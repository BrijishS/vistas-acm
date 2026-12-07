"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import AnnouncementStudio from "@/components/admin/AnnouncementStudio";
import ActivityLogFeed from "@/components/admin/ActivityLogFeed";
import ContentStudio from "@/components/admin/ContentStudio";
import MembershipManager from "@/components/admin/MembershipManager";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";
import { StaggerGroup, StaggerItem } from "@/components/ui/Animated";
import type { ReactNode } from "react";

type Tab =
  | "overview"
  | "events"
  | "projects"
  | "team"
  | "gallery"
  | "announcements"
  | "memberships";

const NAV: { id: Tab; label: string; index: string }[] = [
  { id: "overview", label: "Overview", index: "00" },
  { id: "events", label: "Events", index: "01" },
  { id: "projects", label: "Projects", index: "02" },
  { id: "team", label: "Team", index: "03" },
  { id: "gallery", label: "Gallery", index: "04" },
  { id: "announcements", label: "Newsroom", index: "05" },
  { id: "memberships", label: "Memberships", index: "06" },
];

function StatCard({ label, value, index, sub }: { label: string; value: number | string; index: string; sub?: string }) {
  return (
    <div className="flex min-h-40 flex-col justify-between border-t border-white/[0.12] p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#AEBBCD]">{label}</span>
        <span className="font-mono text-[9px] text-[#7DD3FC]">{index}</span>
      </div>
      <span className="font-display text-4xl font-semibold leading-none tracking-[-0.06em] text-white sm:text-5xl">{value}</span>
      {sub &&       <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#9AABBF]">{sub}</span>}
    </div>
  );
}

function DashboardPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
      transition={{
        duration: prefersReducedMotion ? 0 : motionDurations.tab,
        ease: motionEase,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [tab, setTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [logoutError, setLogoutError] = useState("");
  const [liveCounts, setLiveCounts] = useState<{
    events: number | null;
    projects: number | null;
    members: number | null;
    gallery: number | null;
  }>({ events: null, projects: null, members: null, gallery: null });
  const [backendStatus, setBackendStatus] = useState<
    "checking" | "connected" | "unconfigured" | "error"
  >("checking");
  const [backendError, setBackendError] = useState("");

  useEffect(() => {
    const tabIds = new Set<Tab>([
      "overview",
      "events",
      "projects",
      "team",
      "gallery",
      "announcements",
      "memberships",
    ]);

    const syncTabWithHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (tabIds.has(hash as Tab)) {
        setTab(hash as Tab);
      }
    };

    syncTabWithHash();
    window.addEventListener("hashchange", syncTabWithHash);
    window.addEventListener("popstate", syncTabWithHash);
    return () => {
      window.removeEventListener("hashchange", syncTabWithHash);
      window.removeEventListener("popstate", syncTabWithHash);
    };
  }, []);

  const selectTab = (nextTab: Tab) => {
    setTab(nextTab);
    const nextHash = `#${nextTab}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", `${window.location.pathname}${nextHash}`);
    }
  };

  useEffect(() => {
    let cancelled = false;

    Promise.all(
      ["events", "projects", "team_members", "gallery_items"].map(
        async (table) => {
          const response = await fetch(`/api/admin/content/${table}`, {
            cache: "no-store",
          });
          const payload: unknown = await response.json();
          if (!response.ok) {
            const message =
              typeof payload === "object" &&
              payload !== null &&
              "error" in payload &&
              typeof payload.error === "string"
                ? payload.error
                : "Unable to load dashboard totals.";
            throw new Error(message);
          }
          if (
            typeof payload !== "object" ||
            payload === null ||
            !("data" in payload)
          ) {
            throw new Error("Dashboard totals returned an invalid response.");
          }
          if ("configured" in payload && payload.configured === false) {
            return null;
          }
          if (!Array.isArray(payload.data)) {
            throw new Error("Dashboard totals returned an invalid record list.");
          }
          return payload.data.length;
        },
      ),
    )
      .then(([eventCount, projectCount, memberCount, galleryCount]) => {
        if (cancelled) return;
        setLiveCounts({
          events: eventCount,
          projects: projectCount,
          members: memberCount,
          gallery: galleryCount,
        });
        const hasConfiguredSource = [
          eventCount,
          projectCount,
          memberCount,
          galleryCount,
        ].some((count) => count !== null);
        setBackendStatus(hasConfiguredSource ? "connected" : "unconfigured");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setBackendStatus("error");
        setBackendError(
          error instanceof Error
            ? error.message
            : "Unable to load dashboard totals.",
        );
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogout = async () => {
    setLogoutError("");
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) {
        setLogoutError("Unable to sign out. Please try again.");
        return;
      }
      router.refresh();
    } catch (error) {
      if (error instanceof TypeError) {
        setLogoutError("Unable to reach the server. Please try again.");
        return;
      }
      throw error;
    }
  };

  const overviewCards = [
    { label: "Events", value: liveCounts.events ?? "—", index: "01", sub: "Database records" },
    { label: "Projects", value: liveCounts.projects ?? "—", index: "02", sub: "Database records" },
    { label: "Members", value: liveCounts.members ?? "—", index: "03", sub: "Database records" },
    { label: "Gallery", value: liveCounts.gallery ?? "—", index: "04", sub: "Database records" },
  ];
  const analyticsValues = [
    { label: "Events", value: liveCounts.events },
    { label: "Projects", value: liveCounts.projects },
    { label: "Team members", value: liveCounts.members },
    { label: "Gallery items", value: liveCounts.gallery },
  ];
  const analyticsMaximum = Math.max(
    1,
    ...analyticsValues
      .map((item) => item.value)
      .filter((value): value is number => value !== null),
  );

  return (
    <motion.div
      initial={
        !prefersReducedMotion
          ? { opacity: 0.96 }
          : false
      }
      animate={{ opacity: 1 }}
      transition={{
        duration: prefersReducedMotion ? 0 : motionDurations.activation,
        ease: motionEase,
      }}
      className="min-h-screen flex flex-col lg:flex-row"
    >
      {/* Sidebar */}
      <motion.aside
        initial={
          !prefersReducedMotion
            ? { opacity: 0.95, x: -6 }
            : false
        }
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : motionDurations.fast,
          delay: prefersReducedMotion ? 0 : 0.03,
          ease: motionEase,
        }}
        className={`w-full border-b border-white/[0.08] bg-[#0B1422] py-3 transition-all duration-300 lg:flex-shrink-0 lg:border-b-0 lg:border-r lg:py-6 ${sidebarOpen ? "lg:w-56" : "lg:w-16"}`}
      >
        {/* Logo row */}
        <div className={`mb-3 flex items-center gap-3 px-4 lg:mb-8 ${sidebarOpen ? "" : "lg:justify-center"}`}>
          <div className="h-10 w-10 flex-shrink-0">
            <Image
              src="/images/vistas-acm-blue-logo-transparent.png"
              alt="VISTAS ACM emblem"
              width={442}
              height={374}
              sizes="40px"
              className="h-full w-full object-contain"
            />
            <svg className="hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          {sidebarOpen && (
            <div>
              <p className="font-heading font-semibold text-white text-xs">VISTAS ACM / ADMIN</p>
              <p className="font-mono text-[8px] text-[#9B90A7] uppercase tracking-widest">Dashboard</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav aria-label="Dashboard sections" className="flex max-w-full flex-1 gap-1 overflow-x-auto px-2 lg:block lg:space-y-1 lg:overflow-visible">
          {NAV.map((n, index) => (
            <motion.button
              key={n.id}
              initial={
                !prefersReducedMotion
                  ? { opacity: 0.94, x: -3 }
                  : false
              }
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : motionDurations.fast,
                delay: prefersReducedMotion ? 0 : 0.06 + index * 0.018,
              }}
              onClick={() => selectTab(n.id)}
              aria-pressed={tab === n.id}
              className={`relative flex min-h-11 w-auto shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-left transition-all duration-200 lg:w-full lg:gap-3 lg:py-2.5 ${
                tab === n.id
                  ? "text-[#147DCC]"
                  : "text-[#AEBBCD] hover:text-white hover:bg-white/[0.035]"
              }`}
            >
              {tab === n.id && (
                <motion.span
                  aria-hidden="true"
                  layoutId="admin-active-tab"
                  transition={{
                    duration: prefersReducedMotion ? 0 : motionDurations.tab,
                    ease: motionEase,
                  }}
                  className="absolute inset-0 rounded-xl border border-[rgba(20,125,204,0.2)] bg-[rgba(20,125,204,0.1)]"
                />
              )}
              <span className="relative z-10 flex-shrink-0 font-mono text-[9px] text-[#7DD3FC]">{n.index}</span>
              {sidebarOpen && <span className="relative z-10 whitespace-nowrap font-heading font-medium text-xs">{n.label}</span>}
            </motion.button>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div className="mt-2 flex gap-2 px-2 lg:mt-4 lg:flex-col lg:space-y-2">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="hidden min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[#9B90A7] transition-all duration-200 hover:bg-[rgba(255,255,255,0.03)] hover:text-[#D5DEEA] lg:flex"
          >
            <span className="text-sm flex-shrink-0">{sidebarOpen ? "◀" : "▶"}</span>
            {sidebarOpen && <span className="font-mono text-[10px] uppercase tracking-wider">Collapse</span>}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-11 flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-[#9B90A7] transition-all duration-200 hover:bg-[rgba(255,0,0,0.04)] hover:text-red-400 lg:w-full lg:flex-none"
          >
            <span aria-hidden="true" className="text-sm flex-shrink-0">↪</span>
            {sidebarOpen && <span className="font-mono text-[10px] uppercase tracking-wider">Sign Out</span>}
          </button>
          {logoutError && <p role="alert" className="self-center px-3 font-mono text-[9px] text-red-300">{logoutError}</p>}
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="min-w-0 flex-1 overflow-auto">
        {/* Top bar */}
        <motion.div
          initial={
            !prefersReducedMotion
              ? { opacity: 0.96, y: -4 }
              : false
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : motionDurations.fast,
            delay: prefersReducedMotion ? 0 : 0.04,
          }}
          className="sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.08] bg-[#080B12] px-4 py-4 sm:px-8"
        >
          <div>
            <h1 className="font-heading font-semibold text-white text-sm">
              {NAV.find((item) => item.id === tab)?.label ?? tab}
            </h1>
            <p className="font-mono text-[9px] text-[#AEBBCD] uppercase tracking-widest">VISTAS ACM / Control Panel</p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-1.5 w-1.5 rounded-full ${backendStatus === "connected" ? "bg-emerald-400" : backendStatus === "checking" || backendStatus === "unconfigured" ? "bg-amber-300" : "bg-red-400"}`} />
            <span className="font-mono text-[9px] text-[#AEBBCD] uppercase tracking-widest">Authenticated</span>
          </div>
        </motion.div>

        <div className="p-4 sm:p-8">
          <AnimatePresence mode="wait">
            {/* ── Overview ── */}
            {tab === "overview" && (
              <DashboardPanel
                key="overview"
                className="space-y-8"
              >
                <motion.section
                  aria-labelledby="admin-welcome-title"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion
                      ? 0
                      : motionDurations.reveal,
                    ease: motionEase,
                  }}
                  className="grid gap-8 border-b border-white/[0.1] pb-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(220px,0.7fr)] lg:items-end"
                >
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
                      VISTAS ACM / Administration
                    </p>
                    <h2
                      id="admin-welcome-title"
                      className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl"
                    >
                      Chapter workspace
                    </h2>
                    <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-[#B7C7DA]">
                      Review the content currently available to administrators and manage the chapter&apos;s public records.
                    </p>
                  </div>
                  <aside className="flex items-start gap-4 border-l border-[#28B8FF]/50 py-1 pl-4 lg:justify-self-end lg:min-w-[220px]">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        backendStatus === "connected"
                          ? "bg-emerald-400"
                          : backendStatus === "error"
                            ? "bg-red-400"
                            : "bg-amber-300"
                      }`}
                    />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#AEBBCD]">
                        Content service
                      </p>
                      <p className="mt-2 font-display text-lg font-semibold tracking-[-0.03em] text-white">
                        {backendStatus === "connected"
                          ? "Connected"
                          : backendStatus === "checking"
                            ? "Checking"
                            : backendStatus === "error"
                              ? "Unavailable"
                              : "Setup required"}
                      </p>
                      <p className="mt-1 max-w-xs font-body text-xs leading-relaxed text-[#9AABBF]">
                        {backendStatus === "connected"
                          ? "Live records are available to this workspace."
                          : backendStatus === "checking"
                            ? "Checking access to the chapter content source."
                            : backendStatus === "error"
                              ? "The content source could not be reached."
                              : "Configure the content source to manage published records."}
                      </p>
                    </div>
                  </aside>
                </motion.section>
                <StaggerGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {overviewCards.map((card) => (
                    <StaggerItem
                      key={card.label}
                    >
                      <StatCard {...card} />
                    </StaggerItem>
                  ))}
                </StaggerGroup>

                {backendStatus === "connected" && (
                  <figure
                    aria-labelledby="admin-content-inventory-title"
                    className="glass-card rounded-2xl p-5 sm:p-6"
                  >
                    <figcaption className="mb-6">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">
                        Analytics
                      </p>
                      <h3
                        id="admin-content-inventory-title"
                        className="mt-2 font-heading text-sm font-semibold text-white"
                      >
                        Live content inventory
                      </h3>
                    </figcaption>
                    <div className="grid gap-5 sm:grid-cols-2">
                      {analyticsValues.map(({ label, value }) => (
                        <div key={label}>
                          <div className="mb-2 flex items-center justify-between gap-3">
                            <span className="font-body text-xs text-[#D5DEEA]">
                              {label}
                            </span>
                            <span className="font-mono text-xs text-white">
                              {value ?? "—"}
                            </span>
                          </div>
                          <div
                            aria-hidden="true"
                            className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]"
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{
                                width:
                                  value === null
                                    ? "0%"
                                    : `${Math.max(4, (value / analyticsMaximum) * 100)}%`,
                              }}
                              transition={{
                                duration: prefersReducedMotion
                                  ? 0
                                  : motionDurations.reveal,
                                ease: motionEase,
                              }}
                              className="h-full rounded-full bg-[#28B8FF]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </figure>
                )}

                <ActivityLogFeed />

                {/* Quick actions */}
                <motion.div
                  initial={
                    !prefersReducedMotion
                      ? { opacity: 0.96, y: 4 }
                      : false
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : motionDurations.reveal,
                    delay: prefersReducedMotion ? 0 : 0.24,
                    ease: motionEase,
                  }}
                  className="border-y border-white/[0.1] py-6"
                >
                  <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#AEBBCD]">Quick actions</p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: "Browse Events", tab: "events" as Tab },
                      { label: "Browse Projects", tab: "projects" as Tab },
                      { label: "Browse Gallery", tab: "gallery" as Tab },
                    ].map((a) => (
                      <button
                        key={a.label}
                        onClick={() => selectTab(a.tab)}
                        className="min-h-11 rounded-lg border border-white/[0.12] px-4 py-2.5 font-heading text-sm font-medium text-[#D5DEEA] transition-colors duration-200 hover:border-[#28B8FF]/45 hover:text-white"
                      >
                        {a.label} <span aria-hidden>→</span>
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* Info banner */}
                <motion.div
                  initial={
                    !prefersReducedMotion
                      ? { opacity: 0.96, y: 4 }
                      : false
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : motionDurations.reveal,
                    delay: prefersReducedMotion ? 0 : 0.3,
                    ease: motionEase,
                  }}
                  className="border-l-2 border-[#28B8FF] bg-white/[0.025] p-5 sm:p-6"
                >
                  <p className="font-heading font-semibold text-white text-sm mb-2">
                    {backendStatus === "connected"
                      ? "Supabase connected"
                      : backendStatus === "checking"
                        ? "Checking backend"
                        : backendStatus === "error"
                          ? "Backend data unavailable"
                          : "Backend configuration required"}
                  </p>
                  <p className="font-body text-[#D5DEEA] text-sm leading-relaxed">
                    {backendStatus === "connected"
                      ? "Live Supabase records are available to authorized administrators."
                      : backendStatus === "checking"
                        ? "Checking the configured content database."
                        : backendStatus === "error"
                          ? backendError
                          : "Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in the deployment environment, then apply the included SQL migrations."}
                  </p>
                </motion.div>
              </DashboardPanel>
            )}

            {/* ── Events ── */}
            {tab === "events" && (
              <DashboardPanel key="events">
                <ContentStudio table="events" />
              </DashboardPanel>
            )}

            {/* ── Projects ── */}
            {tab === "projects" && (
              <DashboardPanel key="projects">
                <ContentStudio table="projects" />
              </DashboardPanel>
            )}

            {/* ── Team ── */}
            {tab === "team" && (
              <DashboardPanel key="team">
                <ContentStudio table="team_members" />
              </DashboardPanel>
            )}

            {/* ── Gallery ── */}
            {tab === "gallery" && (
              <DashboardPanel key="gallery">
                <ContentStudio table="gallery_items" />
              </DashboardPanel>
            )}

            {tab === "announcements" && (
              <DashboardPanel
                key="announcements"
              >
                <AnnouncementStudio />
              </DashboardPanel>
            )}

            {tab === "memberships" && (
              <DashboardPanel key="memberships">
                <MembershipManager />
              </DashboardPanel>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
