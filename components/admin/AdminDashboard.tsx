"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { events, type Event } from "@/data/events";
import { projects, type Project } from "@/data/projects";
import { teamMembers as team } from "@/data/team";
import { galleryItems as gallery, type GalleryItem } from "@/data/gallery";
import AnnouncementStudio from "@/components/admin/AnnouncementStudio";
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

function StatCard({ label, value, icon, sub }: { label: string; value: number; icon: string; sub?: string }) {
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

function EmptyState({ label }: { label: string }) {
  return (
    <div className="glass-card rounded-2xl p-10 flex flex-col items-center text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(20,125,204,0.2)] bg-[rgba(20,125,204,0.08)] text-[#7DD3FC]">
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 5.75A1.75 1.75 0 0 1 5.75 4h12.5A1.75 1.75 0 0 1 20 5.75v10.5A1.75 1.75 0 0 1 18.25 18H9l-5 3V5.75Z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 9h8M8 13h5" />
        </svg>
      </div>
      <p className="font-heading font-semibold text-white mb-2">No {label} yet</p>
      <p className="font-body text-[#9B90A7] text-sm max-w-sm">
        Connect Supabase or add entries to <code className="text-[#147DCC] font-mono text-xs">data/{label.toLowerCase()}.ts</code> to populate this section.
      </p>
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
  const [liveCounts, setLiveCounts] = useState({
    events: events.length,
    projects: projects.length,
    members: team.length,
    gallery: gallery.length,
  });
  const [backendStatus, setBackendStatus] = useState<
    "checking" | "connected" | "unconfigured"
  >("checking");
  useEffect(() => {
    let cancelled = false;

    Promise.all(
      ["events", "projects", "team_members", "gallery_items"].map(
        async (table) => {
          const response = await fetch(`/api/admin/content/${table}`, {
            cache: "no-store",
          });
          if (!response.ok) return null;
          const payload = await response.json();
          if (payload.configured === false) return null;
          return Array.isArray(payload.data) ? payload.data.length : null;
        },
      ),
    )
      .then(([eventCount, projectCount, memberCount, galleryCount]) => {
        if (cancelled) return;
        if (
          eventCount === null &&
          projectCount === null &&
          memberCount === null &&
          galleryCount === null
        ) {
          setBackendStatus("unconfigured");
          return;
        }
        setLiveCounts({
          events: eventCount ?? events.length,
          projects: projectCount ?? projects.length,
          members: memberCount ?? team.length,
          gallery: galleryCount ?? gallery.length,
        });
        setBackendStatus("connected");
      })
      .catch(() => {
        if (!cancelled) setBackendStatus("unconfigured");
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
    { label: "Events", value: liveCounts.events, icon: "📅", sub: "Total entries" },
    { label: "Projects", value: liveCounts.projects, icon: "🗂", sub: "Total entries" },
    { label: "Members", value: liveCounts.members, icon: "👥", sub: "Verified team" },
    { label: "Gallery", value: liveCounts.gallery, icon: "🖼", sub: "Media items" },
  ];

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
        className={`flex-shrink-0 ${sidebarOpen ? "w-56" : "w-16"} transition-all duration-300 bg-[rgba(255,255,255,0.02)] border-r border-[rgba(20,125,204,0.08)] flex flex-col py-6`}
      >
        {/* Logo row */}
        <div className={`flex items-center gap-3 px-4 mb-8 ${sidebarOpen ? "" : "justify-center"}`}>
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
        <nav className="flex-1 space-y-1 px-2">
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
              onClick={() => setTab(n.id)}
              aria-pressed={tab === n.id}
              className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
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
              {sidebarOpen && <span className="relative z-10 font-heading font-medium text-xs">{n.label}</span>}
            </motion.button>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div className="px-2 mt-4 space-y-2">
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#9B90A7] hover:text-[#D5DEEA] hover:bg-[rgba(255,255,255,0.03)] transition-all duration-200"
          >
            <span className="text-sm flex-shrink-0">{sidebarOpen ? "◀" : "▶"}</span>
            {sidebarOpen && <span className="font-mono text-[10px] uppercase tracking-wider">Collapse</span>}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#9B90A7] hover:text-red-400 hover:bg-[rgba(255,0,0,0.04)] transition-all duration-200"
          >
            <span className="text-sm flex-shrink-0">🚪</span>
            {sidebarOpen && <span className="font-mono text-[10px] uppercase tracking-wider">Sign Out</span>}
          </button>
          {logoutError && <p role="alert" className="px-3 font-mono text-[9px] text-red-300">{logoutError}</p>}
        </div>
      </motion.aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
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
          className="sticky top-0 z-30 bg-[rgba(7,6,16,0.9)] backdrop-blur-xl border-b border-[rgba(20,125,204,0.08)] px-8 py-4 flex items-center justify-between"
        >
          <div>
            <h1 className="font-heading font-semibold text-white text-sm">
              {NAV.find((item) => item.id === tab)?.label ?? tab}
            </h1>
            <p className="font-mono text-[9px] text-[#9B90A7] uppercase tracking-widest">VISTAS ACM Control Panel</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono text-[9px] text-[#9B90A7] uppercase tracking-widest">Admin</span>
          </div>
        </motion.div>

        <div className="p-8">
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
                        onClick={() => setTab(a.tab)}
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
                        : "Backend configuration required"}
                  </p>
                  <p className="font-body text-[#D5DEEA] text-sm leading-relaxed">
                    {backendStatus === "connected"
                      ? "Live Supabase records are available to authorized administrators."
                      : "Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in the deployment environment, then apply the included SQL migration."}
                  </p>
                </motion.div>
              </DashboardPanel>
            )}

            {/* ── Events ── */}
            {tab === "events" && (
              <DashboardPanel
                key="events"
              >
                {events.length === 0 ? (
                  <EmptyState label="Events" />
                ) : (
                  <StaggerGroup className="space-y-3">
                    {events.map((ev: Event) => (
                      <StaggerItem key={ev.id}>
                        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
                          <div>
                            <p className="font-heading font-semibold text-white text-sm">{ev.title}</p>
                            <p className="font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest mt-1">{ev.date}</p>
                          </div>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                )}
              </DashboardPanel>
            )}

            {/* ── Projects ── */}
            {tab === "projects" && (
              <DashboardPanel
                key="projects"
              >
                {projects.length === 0 ? (
                  <EmptyState label="Projects" />
                ) : (
                  <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {projects.map((p: Project) => (
                      <StaggerItem key={p.id}>
                        <div className="glass-card rounded-2xl p-5">
                        <p className="font-heading font-semibold text-white text-sm mb-2">{p.title}</p>
                        <p className="font-body text-[#D5DEEA] text-xs">{p.description}</p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                )}
              </DashboardPanel>
            )}

            {/* ── Team ── */}
            {tab === "team" && (
              <DashboardPanel
                key="team"
              >
                <StaggerGroup className="space-y-3">
                  {team.map((m) => (
                    <StaggerItem key={m.id}>
                      <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.2)] flex items-center justify-center font-heading font-bold text-sm text-[#147DCC] flex-shrink-0">
                          {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div className="flex-1">
                          <p className="font-heading font-semibold text-white text-sm">{m.name}</p>
                          <p className="font-mono text-[9px] text-[#9B90A7] uppercase tracking-widest">{m.role}</p>
                        </div>
                        <span className="px-3 py-1 rounded-lg bg-[rgba(20,125,204,0.08)] border border-[rgba(20,125,204,0.15)] font-mono text-[9px] text-[#147DCC] uppercase tracking-widest">
                          {m.department}
                        </span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </DashboardPanel>
            )}

            {/* ── Gallery ── */}
            {tab === "gallery" && (
              <DashboardPanel
                key="gallery"
              >
                {gallery.length === 0 ? (
                  <EmptyState label="Gallery" />
                ) : (
                  <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {gallery.map((g: GalleryItem) => (
                      <StaggerItem key={g.id}>
                        <div className="glass-card rounded-xl p-3 aspect-square flex items-center justify-center">
                          <p className="font-mono text-[10px] text-[#9B90A7]">{g.caption}</p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                )}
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
              <DashboardPanel
                key="memberships"
              >
                <EmptyState label="Membership registrations" />
              </DashboardPanel>
            )}
          </AnimatePresence>
        </div>
      </main>
    </motion.div>
  );
}
