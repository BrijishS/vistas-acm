"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { teamMembers, TeamMember } from "@/data/team";
import AtmosphericBg from "@/components/ui/AtmosphericBg";
import { FadeUp } from "@/components/ui/Animated";

function MemberCard({ member, onClick }: { member: TeamMember; onClick: () => void }) {
  return (
    <FadeUp>
      <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        <div className="aspect-[4/5] w-full overflow-hidden relative bg-[radial-gradient(ellipse_at_50%_35%,rgba(155,92,255,0.2),transparent_60%),linear-gradient(145deg,#1A1230,#0B0815)]">
          {member.image ? (
            <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[rgba(198,190,211,0.12)] bg-[radial-gradient(ellipse_at_50%_35%,rgba(155,92,255,0.24),rgba(17,13,32,0.16)_62%,transparent)]">
                <span className="font-display font-semibold text-6xl text-[#C4A3FF]/90">{member.name.charAt(0)}</span>
                <span className="absolute -bottom-8 font-mono text-[8px] uppercase tracking-[0.2em] text-[#C8C1D2]">VISTAS ACM</span>
              </div>
            </div>
          )}
        </div>
        <div className="p-5 sm:p-6 flex flex-1 flex-col">
          <h3 className="font-heading font-semibold text-white leading-snug mb-2">{member.name}</h3>
          <p className="font-mono text-[9px] text-[#C4A3FF] uppercase tracking-[0.14em] leading-relaxed mb-1">{member.role}</p>
          <p className="font-mono text-[9px] text-[#C8C1D2] uppercase tracking-[0.12em] leading-relaxed mb-5">{member.department}</p>
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[rgba(198,190,211,0.08)] pt-4">
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="font-mono text-[9px] text-[#C5BFD0] hover:text-[#C4A3FF] transition-colors uppercase tracking-widest">LinkedIn ↗</a>
          )}
          {member.github && (
            <a href={member.github} target="_blank" rel="noopener noreferrer" className="font-mono text-[9px] text-[#C5BFD0] hover:text-[#C4A3FF] transition-colors uppercase tracking-widest">GitHub ↗</a>
          )}
          {member.instagram && (
            <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="font-mono text-[9px] text-[#C5BFD0] hover:text-[#C4A3FF] transition-colors uppercase tracking-widest">Instagram ↗</a>
          )}
          </div>
          {member.bio && (
            <button type="button" onClick={onClick} className="mt-4 self-start font-mono text-[9px] text-[#C4A3FF] hover:text-white transition-colors uppercase tracking-widest">
              Read profile <span aria-hidden>→</span>
            </button>
          )}
        </div>
      </article>
    </FadeUp>
  );
}

export default function TeamPage() {
  const [selected, setSelected] = useState<TeamMember | null>(null);
  const departments = Array.from(new Set(teamMembers.map((m) => m.department)));

  return (
    <div className="bg-[#070610] text-[#F6F3FA] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <AtmosphericBg opacity={0.45} />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Team</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              People make<br /><span className="gradient-neon">the chapter.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#C5BFD0] max-w-2xl leading-relaxed">
              One team, {teamMembers.length} members. Discover the people, ideas and passion building our chapter.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#070610]">
        <div className="max-w-6xl mx-auto px-6">
          {departments.map((dept) => {
            const members = teamMembers.filter((m) => m.department === dept);
            return (
              <div key={dept} className="mb-14 last:mb-0">
                <FadeUp>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-1 h-6 bg-[#9B5CFF] rounded-full" />
                    <h2 className="font-heading font-semibold text-lg text-white">{dept}</h2>
                    <div className="flex-1 h-px bg-[rgba(155,92,255,0.1)]" />
                    <span className="font-mono text-[9px] text-[#A69AB5] uppercase tracking-widest">{members.length} {members.length === 1 ? "member" : "members"}</span>
                  </div>
                </FadeUp>
                <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
                  {members.map((m) => (
                    <MemberCard key={m.id} member={m} onClick={() => m.bio ? setSelected(m) : null} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bio modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="team-profile-title"
              className="glass rounded-2xl p-8 max-w-md w-full"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  {selected.image ? (
                    <img src={selected.image} alt="" className="w-14 h-14 rounded-xl object-cover border border-[rgba(155,92,255,0.3)]" />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-[rgba(155,92,255,0.1)] border border-[rgba(155,92,255,0.3)] flex items-center justify-center">
                      <span className="font-heading font-bold text-xl text-[#C4A3FF]">{selected.name.charAt(0)}</span>
                    </div>
                  )}
                  <div>
                    <h3 id="team-profile-title" className="font-heading font-semibold text-white">{selected.name}</h3>
                    <p className="font-mono text-[9px] text-[#9B5CFF] uppercase tracking-widest">{selected.role}</p>
                    <p className="font-mono text-[9px] text-[#A69AB5] uppercase tracking-widest">{selected.department}</p>
                  </div>
                </div>
                <button type="button" onClick={() => setSelected(null)} aria-label="Close profile" className="text-[#C5BFD0] hover:text-white transition-colors text-xl">×</button>
              </div>
              {selected.bio && <p className="font-body text-sm text-[#C5BFD0] leading-relaxed mb-6">{selected.bio}</p>}
              <div className="flex gap-4">
                {selected.linkedin && <a href={selected.linkedin} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#9B5CFF] hover:text-white transition-colors uppercase tracking-widest">LinkedIn ↗</a>}
                {selected.github && <a href={selected.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#C5BFD0] hover:text-[#9B5CFF] transition-colors uppercase tracking-widest">GitHub ↗</a>}
                {selected.instagram && <a href={selected.instagram} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#C5BFD0] hover:text-[#9B5CFF] transition-colors uppercase tracking-widest">Instagram ↗</a>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
