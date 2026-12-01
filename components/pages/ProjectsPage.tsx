"use client";

import { projects } from "@/data/projects";
import AtmosphericBg from "@/components/ui/AtmosphericBg";
import { FadeUp } from "@/components/ui/Animated";

export default function ProjectsPage() {
  return (
    <div className="bg-[#070610] text-[#F6F3FA] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <AtmosphericBg opacity={0.45} />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Projects</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Made to<br /><span className="gradient-neon">matter.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#C5BFD0] max-w-2xl leading-relaxed">
              A showcase for ideas built by curious people, from first prototypes to collaborative projects and experiments.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-12 sm:py-14 bg-[#0B0815] border-y border-[rgba(198,190,211,0.08)]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <p className="font-mono text-[9px] text-[#C4A3FF] uppercase tracking-[0.2em] mb-3">VISTAS ACM / Project space</p>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-2">Ideas deserve to be built.</h2>
                <p className="font-body text-[#D8D2DF] text-sm">A showcase of experiments, useful tools and collaborative work from our community.</p>
              </div>
              <div className="flex shrink-0 items-center gap-4 rounded-xl border border-[rgba(198,190,211,0.1)] bg-[#070610]/60 px-5 py-4">
                <span className="font-display text-3xl font-semibold text-white">{String(projects.length).padStart(2, "0")}</span>
                <div>
                  <p className="font-mono text-[9px] text-[#C4A3FF] uppercase tracking-[0.16em]">Published projects</p>
                  <p className="font-body text-xs text-[#C8C1D2] mt-1">Community showcase</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#070610]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-heading font-semibold text-xl text-white">Selected projects.</h2>
            <span className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest">{projects.length} PROJECTS</span>
          </div>

          {projects.length === 0 ? (
            <FadeUp>
              <div className="glass-card rounded-3xl overflow-hidden grid lg:grid-cols-[0.9fr_1.1fr] min-h-[300px]">
                <div className="relative min-h-[220px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[rgba(198,190,211,0.1)] bg-[#110D20]">
                  <div className="absolute inset-0 ambient-bg opacity-60" aria-hidden />
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
                    <span className="font-mono text-5xl text-[#C4A3FF]/80">&lt;/&gt;</span>
                  </div>
                  <span className="absolute bottom-6 left-7 font-mono text-[9px] uppercase tracking-[0.25em] text-[#C8C1D2]">Projects / Showcase</span>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <p className="font-mono text-[9px] text-[#C4A3FF] uppercase tracking-[0.22em] mb-4">Community showcase</p>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-3">A place for work in progress.</h3>
                  <p className="font-body text-[#D8D2DF] text-sm max-w-lg leading-relaxed">
                    There are no published projects to display yet. Verified project details and links will appear here when the community submits them.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(198,190,211,0.12)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-[#C5BFD0]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C8C1D2]" /> Awaiting published projects
                    </span>
                    <span className="font-mono text-[9px] text-[#A69AB5]">{projects.length.toString().padStart(2, "0")} in the showcase</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, i) => (
                <FadeUp key={project.id} delay={i * 0.1}>
                  <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col">
                    <div className="aspect-[16/9] bg-[#110D20] overflow-hidden relative">
                      {project.image ? (
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="absolute inset-0 ambient-bg bg-[radial-gradient(ellipse_at_50%_50%,rgba(155,92,255,0.14),transparent_60%)] flex items-center justify-center">
                          <span className="font-mono text-sm uppercase tracking-[0.3em] text-[#C4A3FF]">{project.title}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 sm:p-8 flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="font-display font-semibold text-white text-xl sm:text-2xl leading-tight">{project.title}</h3>
                        {project.author && <span className="font-mono text-[9px] text-[#C8C1D2] shrink-0">{project.author}</span>}
                      </div>
                      <p className="font-body text-[#D8D2DF] text-sm leading-relaxed mb-6">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="px-2.5 py-1.5 rounded-lg bg-[rgba(155,92,255,0.08)] border border-[rgba(155,92,255,0.18)] font-mono text-[9px] text-[#D8D2DF] uppercase tracking-wider">{tech}</span>
                        ))}
                      </div>
                      <div className="mt-auto flex flex-wrap gap-5 border-t border-[rgba(198,190,211,0.1)] pt-5">
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] text-[#C4A3FF] hover:text-white transition-colors uppercase tracking-widest">GitHub ↗</a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] text-[#D8D2DF] hover:text-[#C4A3FF] transition-colors uppercase tracking-widest">Live Demo ↗</a>
                        )}
                      </div>
                    </div>
                  </article>
                </FadeUp>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
