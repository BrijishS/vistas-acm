"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { teamMembers, TeamMember } from "@/data/team";
import NeuralBg from "@/components/ui/NeuralBg";
import { FadeUp } from "@/components/ui/Animated";

function MemberCard({ member, onClick }: { member: TeamMember; onClick: () => void }) {
  return (
    <FadeUp>
      <div
        onClick={onClick}
        className={`glass-card rounded-2xl p-6 group hover:-translate-y-1 transition-all duration-300 h-full ${member.bio ? "cursor-pointer" : "cursor-default"}`}
      >
        <div className="w-16 h-16 rounded-2xl bg-[rgba(25,168,255,0.08)] border border-[rgba(25,168,255,0.15)] flex items-center justify-center mb-4 group-hover:border-[rgba(25,168,255,0.4)] transition-colors duration-300">
          {member.image ? (
            <img src={member.image} alt={member.name} className="w-full h-full object-cover rounded-2xl" />
          ) : (
            <span className="font-heading font-bold text-2xl text-[#19a8ff]">{member.name.charAt(0)}</span>
          )}
        </div>
        <h3 className="font-heading font-semibold text-white leading-tight mb-1">{member.name}</h3>
        <p className="font-mono text-[9px] text-[#19a8ff] uppercase tracking-widest mb-0.5">{member.role}</p>
        <p className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest mb-4">{member.department}</p>
        <div className="flex gap-3">
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="font-mono text-[9px] text-[#6b8aaa] hover:text-[#19a8ff] transition-colors uppercase tracking-widest">Li</a>
          )}
          {member.github && (
            <a href={member.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="font-mono text-[9px] text-[#6b8aaa] hover:text-[#19a8ff] transition-colors uppercase tracking-widest">GH</a>
          )}
          {member.instagram && (
            <a href={member.instagram} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="font-mono text-[9px] text-[#6b8aaa] hover:text-[#19a8ff] transition-colors uppercase tracking-widest">IG</a>
          )}
        </div>
        {member.bio && (
          <div className="mt-3 pt-3 border-t border-[rgba(150,200,255,0.06)]">
            <span className="font-mono text-[9px] text-[#6b8aaa]">View bio →</span>
          </div>
        )}
      </div>
    </FadeUp>
  );
}

export default function TeamPage() {
  const [selected, setSelected] = useState<TeamMember | null>(null);
  const departments = Array.from(new Set(teamMembers.map((m) => m.department)));

  return (
    <div className="bg-[#020817] text-[#f2f7ff] min-h-screen">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <NeuralBg opacity={0.3} />
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-50" aria-hidden />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Team</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              People make<br /><span className="gradient-blue">the chapter.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#9aacc4] max-w-2xl leading-relaxed">
              One team, {teamMembers.length} members. Discover the people, ideas and passion building our chapter.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 bg-[#020817]">
        <div className="max-w-6xl mx-auto px-6">
          {departments.map((dept) => {
            const members = teamMembers.filter((m) => m.department === dept);
            return (
              <div key={dept} className="mb-16">
                <FadeUp>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-1 h-6 bg-[#19a8ff] rounded-full" />
                    <h2 className="font-heading font-semibold text-lg text-white">{dept}</h2>
                    <div className="flex-1 h-px bg-[rgba(25,168,255,0.1)]" />
                    <span className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest">{members.length} {members.length === 1 ? "member" : "members"}</span>
                  </div>
                </FadeUp>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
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
              className="glass rounded-2xl p-8 max-w-md w-full"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[rgba(25,168,255,0.1)] border border-[rgba(25,168,255,0.3)] flex items-center justify-center">
                    <span className="font-heading font-bold text-xl text-[#19a8ff]">{selected.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white">{selected.name}</h3>
                    <p className="font-mono text-[9px] text-[#19a8ff] uppercase tracking-widest">{selected.role}</p>
                    <p className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest">{selected.department}</p>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-[#6b8aaa] hover:text-white transition-colors text-xl">×</button>
              </div>
              {selected.bio && <p className="font-body text-sm text-[#9aacc4] leading-relaxed mb-6">{selected.bio}</p>}
              <div className="flex gap-4">
                {selected.linkedin && <a href={selected.linkedin} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#19a8ff] hover:text-white transition-colors uppercase tracking-widest">LinkedIn ↗</a>}
                {selected.github && <a href={selected.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#9aacc4] hover:text-[#19a8ff] transition-colors uppercase tracking-widest">GitHub ↗</a>}
                {selected.instagram && <a href={selected.instagram} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#9aacc4] hover:text-[#19a8ff] transition-colors uppercase tracking-widest">Instagram ↗</a>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
