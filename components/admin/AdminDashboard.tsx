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

const NAV: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "⬛" },
  { id: "events", label: "Events", icon: "📅" },
  { id: "projects", label: "Projects", icon: "🗂" },
  { id: "team", label: "Team", icon: "👥" },
  { id: "gallery", label: "Gallery", icon: "🖼" },
  { id: "announcements", label: "Newsroom", icon: "📰" },
  { id: "memberships", label: "Memberships", icon: "🪪" },
];

function StatCard({ label, value, icon, sub }: { label: string; value: number | string; icon: string; sub?: string }) {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest">{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <span className="font-display font-black text-[2.5rem] text-white leading-none">{value}</span>
      {sub && <span className="font-mono text-[9px] text-[#9B90A7] uppercase tracking-widest">{sub}</span>}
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
    { label: "Events", value: liveCounts.events ?? "—", icon: "📅", sub: "Database records" },
    { label: "Projects", value: liveCounts.projects ?? "—", icon: "🗂", sub: "Database records" },
    { label: "Members", value: liveCounts.members ?? "—", icon: "👥", sub: "Database records" },
    { label: "Gallery", value: liveCounts.gallery ?? "—", icon: "🖼", sub: "Database records" },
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
        className={`w-full transition-all duration-300 bg-[rgba(255,255,255,0.02)] border-b border-[rgba(20,125,204,0.08)] flex flex-col py-3 lg:flex-shrink-0 lg:border-b-0 lg:border-r lg:py-6 ${sidebarOpen ? "lg:w-56" : "lg:w-16"}`}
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
                  : "text-[#9B90A7] hover:text-[#D5DEEA] hover:bg-[rgba(255,255,255,0.03)]"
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
              <span className="relative z-10 flex-shrink-0 text-sm">{n.icon}</span>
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
            <span className="text-sm flex-shrink-0">🚪</span>
            {sidebarOpen && <span className="font-mono text-[10px] uppercase tracking-wider">Sign Out</span>}
          </button>
          {logoutError && <p role="alert" className="self-center px-3 font-mono text-[9px] text-red-300">{logoutError}</p>}
        </div>
      </motion.aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 overflow-auto">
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
          className="sticky top-0 z-30 flex items-center justify-between border-b border-[rgba(20,125,204,0.08)] bg-[rgba(7,6,16,0.9)] px-4 py-4 backdrop-blur-xl sm:px-8"
        >
          <div>
            <h1 className="font-heading font-semibold text-white text-sm">
              {NAV.find((item) => item.id === tab)?.label ?? tab}
            </h1>
            <p className="font-mono text-[9px] text-[#9B90A7] uppercase tracking-widest">VISTAS ACM Control Panel</p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-1.5 w-1.5 rounded-full ${backendStatus === "connected" ? "bg-emerald-400" : backendStatus === "checking" ? "bg-amber-300" : "bg-red-400"}`} />
            <span className="font-mono text-[9px] text-[#9B90A7] uppercase tracking-widest">Admin</span>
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
                  className="pb-1"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7DD3FC]">
                    VISTAS ACM / Administration
                  </p>
                  <h2
                    id="admin-welcome-title"
                    className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl"
                  >
                    Welcome to your dashboard.
                  </h2>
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
                  className="glass-card rounded-2xl p-6"
                >
                  <p className="font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest mb-5">Quick Actions</p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: "Browse Events", tab: "events" as Tab },
                      { label: "Browse Projects", tab: "projects" as Tab },
                      { label: "Browse Gallery", tab: "gallery" as Tab },
                    ].map((a) => (
                      <button
                        key={a.label}
                        onClick={() => selectTab(a.tab)}
                        className="px-5 py-2.5 rounded-xl bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.2)] font-heading font-medium text-sm text-[#147DCC] hover:bg-[rgba(20,125,204,0.2)] transition-all duration-200"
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
                  className="glass-card rounded-2xl p-6 border-l-2 border-[#147DCC]"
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
      </main>
    </motion.div>
  );
}
