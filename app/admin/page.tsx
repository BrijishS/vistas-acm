"use client";

/**
 * VISTAS ACM — Admin Dashboard
 *
 * SECURITY NOTE:
 * This is a client-side password gate for demo purposes only.
 * The password is intentionally visible in source because there is no backend yet.
 * Before going to production, replace with proper server-side authentication
 * (e.g., Supabase Auth, NextAuth.js with a provider, or middleware-based session).
 * Never commit real credentials here.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { events, type Event } from "@/data/events";
import { projects, type Project } from "@/data/projects";
import { teamMembers as team } from "@/data/team";
import { galleryItems as gallery, type GalleryItem } from "@/data/gallery";

const DEMO_PASSWORD = "vistasacm2025";

type Tab = "overview" | "events" | "projects" | "team" | "gallery";

const NAV: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "⬛" },
  { id: "events", label: "Events", icon: "📅" },
  { id: "projects", label: "Projects", icon: "🗂" },
  { id: "team", label: "Team", icon: "👥" },
  { id: "gallery", label: "Gallery", icon: "🖼" },
];

function StatCard({ label, value, icon, sub }: { label: string; value: number; icon: string; sub?: string }) {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-[#4d7a9e] uppercase tracking-widest">{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <span className="font-display font-black text-[2.5rem] text-white leading-none">{value}</span>
      {sub && <span className="font-mono text-[9px] text-[#4d7a9e] uppercase tracking-widest">{sub}</span>}
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="glass-card rounded-2xl p-10 flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-full bg-[rgba(25,168,255,0.08)] border border-[rgba(25,168,255,0.2)] flex items-center justify-center mb-4 text-xl">📭</div>
      <p className="font-heading font-semibold text-white mb-2">No {label} yet</p>
      <p className="font-body text-[#4d7a9e] text-sm max-w-sm">
        Connect Supabase or add entries to <code className="text-[#19a8ff] font-mono text-xs">data/{label.toLowerCase()}.ts</code> to populate this section.
      </p>
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Persist auth in session storage
  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("acm-admin") === "1") {
      setAuthed(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === DEMO_PASSWORD) {
      sessionStorage.setItem("acm-admin", "1");
      setAuthed(true);
    } else {
      setPwError("Incorrect password. Try again.");
      setPw("");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("acm-admin");
    setAuthed(false);
    setPw("");
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#020817] flex items-center justify-center px-6">
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" aria-hidden />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="glass-card rounded-2xl p-10 w-full max-w-sm relative z-10"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[rgba(25,168,255,0.1)] border border-[rgba(25,168,255,0.3)] flex items-center justify-center">
              <svg className="w-5 h-5 text-[#19a8ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <p className="font-mono text-[9px] text-[#4d7a9e] uppercase tracking-widest">VISTAS ACM</p>
              <h1 className="font-heading font-semibold text-white text-sm">Admin Dashboard</h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block font-mono text-[10px] text-[#4d7a9e] uppercase tracking-widest mb-2">Admin Password</label>
              <input
                type="password"
                value={pw}
                onChange={(e) => { setPw(e.target.value); setPwError(""); }}
                placeholder="Enter password"
                autoFocus
                className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(25,168,255,0.15)] text-white font-body text-sm placeholder:text-[#2d4a66] focus:outline-none focus:border-[rgba(25,168,255,0.5)] transition-colors"
              />
              {pwError && (
                <p className="mt-2 text-red-400 font-mono text-[10px]">{pwError}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#19a8ff] text-[#020817] font-heading font-semibold text-sm tracking-wide hover:bg-white transition-colors duration-300"
            >
              Access Dashboard
            </button>
          </form>

          <p className="mt-6 font-mono text-[9px] text-[#2d4a66] text-center uppercase tracking-widest">
            Demo only — not for production use
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020817] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside
        className={`flex-shrink-0 ${sidebarOpen ? "w-56" : "w-16"} transition-all duration-300 bg-[rgba(255,255,255,0.02)] border-r border-[rgba(25,168,255,0.08)] flex flex-col py-6`}
      >
        {/* Logo row */}
        <div className={`flex items-center gap-3 px-4 mb-8 ${sidebarOpen ? "" : "justify-center"}`}>
          <div className="w-8 h-8 rounded-lg bg-[rgba(25,168,255,0.1)] border border-[rgba(25,168,255,0.3)] flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-[#19a8ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          {sidebarOpen && (
            <div>
              <p className="font-heading font-semibold text-white text-xs">ACM Admin</p>
              <p className="font-mono text-[8px] text-[#4d7a9e] uppercase tracking-widest">Dashboard</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-2">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                tab === n.id
                  ? "bg-[rgba(25,168,255,0.1)] border border-[rgba(25,168,255,0.2)] text-[#19a8ff]"
                  : "text-[#4d7a9e] hover:text-[#9aacc4] hover:bg-[rgba(255,255,255,0.03)]"
              }`}
            >
              <span className="text-sm flex-shrink-0">{n.icon}</span>
              {sidebarOpen && <span className="font-heading font-medium text-xs">{n.label}</span>}
            </button>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div className="px-2 mt-4 space-y-2">
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#4d7a9e] hover:text-[#9aacc4] hover:bg-[rgba(255,255,255,0.03)] transition-all duration-200"
          >
            <span className="text-sm flex-shrink-0">{sidebarOpen ? "◀" : "▶"}</span>
            {sidebarOpen && <span className="font-mono text-[10px] uppercase tracking-wider">Collapse</span>}
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#4d7a9e] hover:text-red-400 hover:bg-[rgba(255,0,0,0.04)] transition-all duration-200"
          >
            <span className="text-sm flex-shrink-0">🚪</span>
            {sidebarOpen && <span className="font-mono text-[10px] uppercase tracking-wider">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-30 bg-[rgba(2,8,23,0.9)] backdrop-blur-xl border-b border-[rgba(25,168,255,0.08)] px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-heading font-semibold text-white text-sm capitalize">{tab}</h1>
            <p className="font-mono text-[9px] text-[#4d7a9e] uppercase tracking-widest">VISTAS ACM Control Panel</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono text-[9px] text-[#4d7a9e] uppercase tracking-widest">Admin</span>
          </div>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {/* ── Overview ── */}
            {tab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard label="Events" value={events.length} icon="📅" sub="Total entries" />
                  <StatCard label="Projects" value={projects.length} icon="🗂" sub="Total entries" />
                  <StatCard label="Members" value={team.length} icon="👥" sub="Verified team" />
                  <StatCard label="Gallery" value={gallery.length} icon="🖼" sub="Media items" />
                </div>

                {/* Quick actions */}
                <div className="glass-card rounded-2xl p-6">
                  <p className="font-mono text-[10px] text-[#4d7a9e] uppercase tracking-widest mb-5">Quick Actions</p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: "Add Event", tab: "events" as Tab },
                      { label: "Add Project", tab: "projects" as Tab },
                      { label: "Add Gallery Item", tab: "gallery" as Tab },
                    ].map((a) => (
                      <button
                        key={a.label}
                        onClick={() => setTab(a.tab)}
                        className="px-5 py-2.5 rounded-xl bg-[rgba(25,168,255,0.1)] border border-[rgba(25,168,255,0.2)] font-heading font-medium text-sm text-[#19a8ff] hover:bg-[rgba(25,168,255,0.2)] transition-all duration-200"
                      >
                        + {a.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Info banner */}
                <div className="glass-card rounded-2xl p-6 border-l-2 border-[#19a8ff]">
                  <p className="font-heading font-semibold text-white text-sm mb-2">🔗 Connect a backend for live CRUD</p>
                  <p className="font-body text-[#9aacc4] text-sm leading-relaxed">
                    Currently running on local TypeScript data files. To enable real-time content management,
                    connect{" "}
                    <span className="text-[#19a8ff] font-mono text-xs">Supabase Free Tier</span> and implement
                    server actions in <span className="font-mono text-xs text-[#19a8ff]">app/api/</span>.
                    The UI is ready — just wire up the data layer.
                  </p>
                </div>
              </motion.div>
            )}

            {/* ── Events ── */}
            {tab === "events" && (
              <motion.div
                key="events"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {events.length === 0 ? (
                  <EmptyState label="Events" />
                ) : (
                  <div className="space-y-3">
                    {events.map((ev: Event, i: number) => (
                      <div key={i} className="glass-card rounded-2xl p-5 flex items-center justify-between">
                        <div>
                          <p className="font-heading font-semibold text-white text-sm">{ev.title}</p>
                          <p className="font-mono text-[10px] text-[#4d7a9e] uppercase tracking-widest mt-1">{ev.date}</p>
                        </div>
                        <button className="px-4 py-1.5 rounded-lg border border-[rgba(25,168,255,0.2)] font-mono text-[10px] text-[#19a8ff] uppercase tracking-wider hover:bg-[rgba(25,168,255,0.1)] transition-colors">Edit</button>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* ── Projects ── */}
            {tab === "projects" && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {projects.length === 0 ? (
                  <EmptyState label="Projects" />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((p: Project, i: number) => (
                      <div key={i} className="glass-card rounded-2xl p-5">
                        <p className="font-heading font-semibold text-white text-sm mb-2">{p.title}</p>
                        <p className="font-body text-[#9aacc4] text-xs">{p.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* ── Team ── */}
            {tab === "team" && (
              <motion.div
                key="team"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-3">
                  {team.map((m, i) => (
                    <div key={i} className="glass-card rounded-2xl p-5 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[rgba(25,168,255,0.1)] border border-[rgba(25,168,255,0.2)] flex items-center justify-center font-heading font-bold text-sm text-[#19a8ff] flex-shrink-0">
                        {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <div className="flex-1">
                        <p className="font-heading font-semibold text-white text-sm">{m.name}</p>
                        <p className="font-mono text-[9px] text-[#4d7a9e] uppercase tracking-widest">{m.role}</p>
                      </div>
                      <span className="px-3 py-1 rounded-lg bg-[rgba(25,168,255,0.08)] border border-[rgba(25,168,255,0.15)] font-mono text-[9px] text-[#19a8ff] uppercase tracking-widest">
                        {m.department}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ── Gallery ── */}
            {tab === "gallery" && (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {gallery.length === 0 ? (
                  <EmptyState label="Gallery" />
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {gallery.map((g: GalleryItem, i: number) => (
                      <div key={i} className="glass-card rounded-xl p-3 aspect-square flex items-center justify-center">
                        <p className="font-mono text-[10px] text-[#4d7a9e]">{g.caption}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
