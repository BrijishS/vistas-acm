"use client";

import Link from "next/link";
import { teamMembers } from "@/data/team";
import { FadeUp } from "@/components/ui/Animated";

export default function TeamSection() {
  const featured = teamMembers.slice(0, 4);

  return (
    <section id="team" className="liquid-light py-28 sm:py-36 bg-[#070610] relative overflow-hidden">
      <div className="absolute inset-0 ambient-bg opacity-30 pointer-events-none" aria-hidden />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at right, rgba(155,92,255,0.05) 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-[0.5em]">05 / Our Crew</span>
          <div className="flex-1 h-px bg-[rgba(155,92,255,0.15)]" />
        </FadeUp>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <FadeUp delay={0.1}>
            <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white">
              People make<br /><span className="gradient-neon">the chapter.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Link href="/team" className="inline-flex items-center gap-2 font-mono text-xs text-[#9B5CFF] hover:text-white transition-colors link-underline uppercase tracking-widest">
              Meet the full crew ↗
            </Link>
          </FadeUp>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map((member, i) => (
            <FadeUp key={member.id} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-5 group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-14 h-14 rounded-xl bg-[rgba(155,92,255,0.08)] border border-[rgba(155,92,255,0.15)] flex items-center justify-center mb-4 group-hover:border-[rgba(155,92,255,0.4)] transition-colors duration-300">
                  <span className="font-heading font-bold text-xl text-[#9B5CFF]">{member.name.charAt(0)}</span>
                </div>
                <h3 className="font-heading font-semibold text-white text-sm leading-tight mb-1">{member.name}</h3>
                <p className="font-mono text-[9px] text-[#9B5CFF] uppercase tracking-widest mb-1">{member.role}</p>
                <p className="font-mono text-[9px] text-[#A69AB5] uppercase tracking-widest">{member.department}</p>
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-3 font-mono text-[9px] text-[#A69AB5] hover:text-[#9B5CFF] transition-colors uppercase tracking-widest">
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <p className="mt-6 font-mono text-[10px] text-[#A69AB5] text-center">
            + {teamMembers.length - featured.length} more members →{" "}
            <Link href="/team" className="text-[#9B5CFF] hover:text-white transition-colors">see all</Link>
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
