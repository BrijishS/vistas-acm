"use client";

import Link from "next/link";
import { projects } from "@/data/projects";
import { FadeUp } from "@/components/ui/Animated";

export default function ProjectsSection() {
  const featured = projects.slice(0, 3);

  return (
    <section id="projects" className="py-28 sm:py-36 bg-[#020817] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" aria-hidden />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em]">04 / Projects</span>
          <div className="flex-1 h-px bg-[rgba(25,168,255,0.15)]" />
        </FadeUp>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <FadeUp delay={0.1}>
            <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white">
              Made to<br /><span className="gradient-blue">matter.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Link href="/projects" className="inline-flex items-center gap-2 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors link-underline uppercase tracking-widest">
              All projects ↗
            </Link>
          </FadeUp>
        </div>

        {featured.length === 0 ? (
          <FadeUp delay={0.1}>
            <div className="glass-card rounded-2xl p-16 text-center">
              <div className="w-12 h-12 mx-auto mb-6 rounded-xl border border-[rgba(25,168,255,0.2)] flex items-center justify-center">
                <span className="font-mono text-[#19a8ff] text-lg">◈</span>
              </div>
              <h3 className="font-heading font-semibold text-xl text-white mb-3">More ideas are taking shape.</h3>
              <p className="font-body text-[#9aacc4] text-sm max-w-sm mx-auto leading-relaxed">
                A collection of experiments, useful tools and collaborative work from curious minds at VISTAS ACM.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-1.5 mt-6 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors uppercase tracking-widest">
                Submit a project ↗
              </Link>
            </div>
          </FadeUp>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featured.map((p, i) => (
              <FadeUp key={p.id} delay={i * 0.1}>
                <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full">
                  {p.image && (
                    <div className="aspect-video bg-[#06162b] overflow-hidden">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-heading font-semibold text-white text-lg mb-2">{p.title}</h3>
                    <p className="font-body text-[#9aacc4] text-sm leading-relaxed mb-4 line-clamp-3">{p.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.techStack.slice(0, 3).map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-[rgba(25,168,255,0.06)] border border-[rgba(25,168,255,0.12)] font-mono text-[9px] text-[#9aacc4]">{t}</span>
                      ))}
                    </div>
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#19a8ff] hover:text-white transition-colors uppercase tracking-widest">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
