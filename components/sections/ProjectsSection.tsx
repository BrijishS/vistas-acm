"use client";

import Link from "next/link";
import Image from "next/image";
import { projects as fallbackProjects } from "@/data/projects";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";
import { usePublicContent } from "@/components/hooks/usePublicContent";
import { mapPublicProject } from "@/lib/public-content";

export default function ProjectsSection() {
  const { records: projects } = usePublicContent(
    "projects",
    fallbackProjects,
    mapPublicProject,
  );
  const featured = projects.slice(0, 3);

  return (
    <section id="projects" className="py-28 sm:py-36 bg-[#080B12] relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em]">04 / Projects</span>
        </FadeUp>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <FadeUp delay={0.1}>
            <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white">
              Made to<br /><span className="gradient-neon">matter.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Link href="/projects" className="inline-flex items-center gap-2 font-mono text-xs text-[#147DCC] hover:text-white transition-colors link-underline uppercase tracking-widest">
              All projects ↗
            </Link>
          </FadeUp>
        </div>

        {featured.length === 0 ? (
          <FadeUp delay={0.1}>
            <div className="grid gap-8 border-y border-white/[0.1] py-8 sm:py-10 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
              <div className="max-w-2xl">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">Project lab / open call</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">No projects are published in the showcase yet.</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#D5DEEA]">
                  When community work is submitted and verified, its details and links will be listed here.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-7 gap-y-3 md:flex-col md:items-start">
                <Link href="/projects" className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DD3FC] transition-colors hover:text-white">Open project lab ↗</Link>
                <Link href="/domains" className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D5DEEA] transition-colors hover:text-white">Explore computing fields →</Link>
              </div>
            </div>
          </FadeUp>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featured.map((p, i) => (
              <CreativeReveal key={p.id} variant="image" delay={Math.min(i * 0.06, 0.12)}>
                <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full">
                  {p.image && (
                    <div className="relative aspect-video bg-[#13243A] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-heading font-semibold text-white text-lg mb-2">{p.title}</h3>
                    <p className="font-body text-[#D5DEEA] text-sm leading-relaxed mb-4 line-clamp-3">{p.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.techStack.slice(0, 3).map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-[rgba(20,125,204,0.06)] border border-[rgba(20,125,204,0.12)] font-mono text-[9px] text-[#D5DEEA]">{t}</span>
                      ))}
                    </div>
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#147DCC] hover:text-white transition-colors uppercase tracking-widest">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </article>
              </CreativeReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
