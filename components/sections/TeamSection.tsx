"use client";

import Link from "next/link";
import { teamDirectoryMembers } from "@/data/team";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";
import { usePublicContent } from "@/components/hooks/usePublicContent";
import { mapPublicTeamMember } from "@/lib/public-content";

export default function TeamSection() {
  const { records: members, loading } = usePublicContent(
    "team_members",
    teamDirectoryMembers,
    mapPublicTeamMember,
  );
  const featured = members.slice(0, 4);

  return (
    <section id="team" className="py-28 sm:py-36 bg-[#080B12] relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em]">Our Team</span>
        </FadeUp>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <FadeUp delay={0.1}>
            <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white">
              People make<br /><span className="gradient-neon">the chapter.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Link href="/team" className="inline-flex items-center gap-2 font-mono text-xs text-[#147DCC] hover:text-white transition-colors link-underline uppercase tracking-widest">
              Meet the full team ↗
            </Link>
          </FadeUp>
        </div>

        {loading ? (
          <p role="status" className="text-sm text-[#B7C7DA]">
            Loading the published team directory…
          </p>
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.map((member, i) => (
              <CreativeReveal key={member.id} variant={i % 2 === 0 ? "panel" : "archive"} delay={Math.min(i * 0.045, 0.14)}>
                <div className="glass-card group rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-[rgba(20,125,204,0.15)] bg-[rgba(20,125,204,0.08)] transition-colors duration-300 group-hover:border-[rgba(20,125,204,0.4)]">
                    <span className="font-heading text-xl font-bold text-[#147DCC]">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="mb-1 font-heading text-sm font-semibold leading-tight">
                    <Link
                      href={`/team/${member.id}`}
                      className="text-white transition-colors hover:text-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                    >
                      {member.name}
                    </Link>
                  </h3>
                  <p className="mb-1 font-mono text-[9px] uppercase tracking-widest text-[#147DCC]">
                    {member.role}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-[#AEBBCD]">
                    {member.department}
                  </p>
                  <Link
                    href={`/team/${member.id}`}
                    className="mt-3 inline-flex min-h-11 items-center font-mono text-[9px] uppercase tracking-widest text-[#7DD3FC] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                  >
                    View profile ↗
                  </Link>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-[#AEBBCD] transition-colors hover:text-[#147DCC]"
                    >
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              </CreativeReveal>
            ))}
          </div>
        ) : (
          <p role="status" className="text-sm text-[#B7C7DA]">
            No team profiles have been published yet.
          </p>
        )}

        {members.length > featured.length && (
          <FadeUp delay={0.3}>
            <p className="mt-6 font-mono text-[10px] text-[#AEBBCD] text-center">
              + {members.length - featured.length} more members →{" "}
              <Link href="/team" className="text-[#147DCC] hover:text-white transition-colors">see all</Link>
            </p>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
