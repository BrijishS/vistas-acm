"use client";

import { projects } from "@/data/projects";
import NeuralBg from "@/components/ui/NeuralBg";
import { FadeUp } from "@/components/ui/Animated";

export default function ProjectsPage() {
  return (
    <div className="bg-[#020817] text-[#f2f7ff] min-h-screen">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <NeuralBg opacity={0.3} />
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-50" aria-hidden />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Projects</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Made to<br /><span className="gradient-blue">matter.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#9aacc4] max-w-2xl leading-relaxed">
              A showcase for ideas built by curious people, from first prototypes to collaborative projects and experiments.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-10 bg-[#040d1e] border-y border-[rgba(150,200,255,0.06)]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="glass-card rounded-2xl p-8">
              <p className="font-mono text-[9px] text-[#19a8ff] uppercase tracking-widest mb-2">THE VISTAS ACM PROJECT SPACE</p>
              <h2 className="font-heading font-semibold text-2xl text-white mb-2">Ideas deserve to be built.</h2>
              <p className="font-body text-[#9aacc4] text-sm">A showcase of experiments, useful tools and collaborative work from our community.</p>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 bg-[#020817]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-heading font-semibold text-xl text-white">Selected projects.</h2>
            <span className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest">{projects.length} PROJECTS</span>
          </div>

          {projects.length === 0 ? (
            <FadeUp>
              <div className="glass-card rounded-2xl p-16 text-center">
                <div className="w-12 h-12 mx-auto mb-6 rounded-xl border border-[rgba(25,168,255,0.2)] flex items-center justify-center">
                  <span className="font-mono text-[#19a8ff]">◈</span>
                </div>
                <h3 className="font-heading font-semibold text-xl text-white mb-3">NOTHING IN THIS CATEGORY YET</h3>
                <p className="font-body text-[#9aacc4] text-sm max-w-sm mx-auto leading-relaxed">
                  More ideas are taking shape. Published projects from the VISTAS ACM community will appear here.
                </p>
                <p className="font-mono text-[9px] text-[#6b8aaa] mt-4">0 published projects from the VISTAS ACM community.</p>
              </div>
            </FadeUp>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, i) => (
                <FadeUp key={project.id} delay={i * 0.1}>
                  <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full">
                    {project.image && (
                      <div className="aspect-video bg-[#06162b] overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="p-7">
                      <h3 className="font-heading font-semibold text-white text-xl mb-3">{project.title}</h3>
                      <p className="font-body text-[#9aacc4] text-sm leading-relaxed mb-5">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="px-2 py-1 rounded-lg bg-[rgba(25,168,255,0.06)] border border-[rgba(25,168,255,0.12)] font-mono text-[9px] text-[#9aacc4] uppercase tracking-wider">{tech}</span>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#19a8ff] hover:text-white transition-colors uppercase tracking-widest">GitHub ↗</a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#9aacc4] hover:text-[#19a8ff] transition-colors uppercase tracking-widest">Live Demo ↗</a>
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
