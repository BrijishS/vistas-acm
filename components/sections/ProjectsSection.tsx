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
            <div className="glass-card rounded-3xl overflow-hidden grid md:grid-cols-[0.7fr_1.3fr] min-h-[260px]">
              <div className="relative min-h-[200px] overflow-hidden border-b md:border-b-0 md:border-r border-[rgba(200,197,213,0.1)] bg-[#13243A]">
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
                  <span className="font-mono text-4xl text-[#7DD3FC]/80">&lt;/&gt;</span>
                </div>
                <span className="absolute bottom-5 left-6 font-mono text-[9px] uppercase tracking-[0.2em] text-[#B7C7DA]">Projects / Showcase</span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.2em] mb-3">Community showcase</p>
                <h3 className="font-display font-semibold text-2xl text-white mb-3">More ideas are taking shape.</h3>
                <p className="font-body text-[#D8D2DF] text-sm max-w-lg leading-relaxed">
                  There are no published projects to display yet. Verified work and project links will appear here when the community adds them.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-1.5 mt-5 font-mono text-[10px] text-[#7DD3FC] hover:text-white transition-colors uppercase tracking-widest">
                  Submit a project ↗
                </Link>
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
