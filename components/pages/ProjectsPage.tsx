"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { FadeUp } from "@/components/ui/Animated";

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const prefersReducedMotion = useReducedMotion() === true;
  const categories = [
    "All",
    ...Array.from(
      new Set(
        projects
          .map((project) => project.category)
          .filter((value): value is string => Boolean(value)),
      ),
    ),
  ];
  const filteredProjects = projects.filter((project) => {
    const normalizedQuery = query.trim().toLowerCase();
    return (
      (category === "All" || project.category === category) &&
      (!normalizedQuery ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.techStack.some((tech) =>
          tech.toLowerCase().includes(normalizedQuery),
        ))
    );
  });
  return (
    <div className="bg-[#080B12] text-[#F8F7FF] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Projects</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Made to<br /><span className="gradient-neon">matter.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#D5DEEA] max-w-2xl leading-relaxed">
              A showcase for ideas built by curious people, from first prototypes to collaborative projects and experiments.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-12 sm:py-14 bg-[#101B2B] border-y border-[rgba(200,197,213,0.08)]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.2em] mb-3">VISTAS ACM / Project space</p>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-2">Ideas deserve to be built.</h2>
                <p className="font-body text-[#D8D2DF] text-sm">A showcase of experiments, useful tools and collaborative work from our community.</p>
              </div>
              <div className="flex shrink-0 items-center gap-4 rounded-xl border border-[rgba(200,197,213,0.1)] bg-[#080B12]/60 px-5 py-4">
                <span className="font-display text-3xl font-semibold text-white">{String(projects.length).padStart(2, "0")}</span>
                <div>
                  <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.16em]">Published projects</p>
                  <p className="font-body text-xs text-[#B7C7DA] mt-1">Community showcase</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#080B12]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="font-heading font-semibold text-xl text-white">Selected projects.</h2>
              <label className="mt-4 block max-w-xl">
                <span className="sr-only">Search projects</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search title, description or technology"
                  className="h-11 w-full rounded-xl border border-[rgba(200,197,213,0.12)] bg-[rgba(16,27,43,0.72)] px-4 font-body text-sm text-[#E9F2FF] placeholder:text-[#8897AA] focus:border-[#147DCC] focus:outline-none"
                />
              </label>
            </div>
            {categories.length > 1 && (
              <div className="flex max-w-full gap-2 overflow-x-auto">
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={category === item}
                    className={`shrink-0 rounded-lg border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                      category === item
                        ? "border-[#147DCC] bg-[rgba(20,125,204,0.12)] text-[#28B8FF]"
                        : "border-[rgba(200,197,213,0.12)] text-[#D5DEEA]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          {projects.length === 0 ? (
            <FadeUp>
              <div className="glass-card rounded-3xl overflow-hidden grid lg:grid-cols-[0.9fr_1.1fr] min-h-[300px]">
                <div className="relative min-h-[220px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[rgba(200,197,213,0.1)] bg-[#13243A]">
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
                    <span className="font-mono text-5xl text-[#7DD3FC]/80">&lt;/&gt;</span>
                  </div>
                  <span className="absolute bottom-6 left-7 font-mono text-[9px] uppercase tracking-[0.25em] text-[#B7C7DA]">Projects / Showcase</span>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.22em] mb-4">Community showcase</p>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-3">A place for work in progress.</h3>
                  <p className="font-body text-[#D8D2DF] text-sm max-w-lg leading-relaxed">
                    There are no published projects to display yet. Verified project details and links will appear here when the community submits them.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,197,213,0.12)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-[#D5DEEA]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B7C7DA]" /> Awaiting published projects
                    </span>
                    <span className="font-mono text-[9px] text-[#AEBBCD]">{projects.length.toString().padStart(2, "0")} in the showcase</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          ) : filteredProjects.length === 0 ? (
            <FadeUp>
            <div className="rounded-2xl border border-[rgba(200,197,213,0.1)] px-6 py-12 text-center">
              <p className="font-heading text-lg font-semibold text-[#F8F7FF]">
                No matching projects
              </p>
              <p className="mt-2 font-body text-sm text-[#D5DEEA]">
                Try a different title, technology or category.
              </p>
            </div>
            </FadeUp>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredProjects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.985 }}
                    viewport={{ once: true, margin: "-64px 0px" }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.4,
                      delay: prefersReducedMotion ? 0 : Math.min(i * 0.045, 0.18),
                      ease: "easeOut",
                    }}
                    className="h-full"
                  >
                  <article className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col">
                    <div className="aspect-[16/9] bg-[#13243A] overflow-hidden relative">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-mono text-sm uppercase tracking-[0.3em] text-[#7DD3FC]">{project.title}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 sm:p-8 flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="font-display font-semibold text-white text-xl sm:text-2xl leading-tight">{project.title}</h3>
                        {project.author && <span className="font-mono text-[9px] text-[#B7C7DA] shrink-0">{project.author}</span>}
                      </div>
                      <p className="font-body text-[#D8D2DF] text-sm leading-relaxed mb-6">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="project-tech-tag px-2.5 py-1.5 rounded-lg bg-[rgba(20,125,204,0.08)] border border-[rgba(20,125,204,0.18)] font-mono text-[9px] text-[#D8D2DF] uppercase tracking-wider">{tech}</span>
                        ))}
                      </div>
                      <div className="mt-auto flex flex-wrap gap-5 border-t border-[rgba(200,197,213,0.1)] pt-5">
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] text-[#7DD3FC] hover:text-white transition-colors uppercase tracking-widest">GitHub ↗</a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] text-[#D8D2DF] hover:text-[#7DD3FC] transition-colors uppercase tracking-widest">Live Demo ↗</a>
                        )}
                      </div>
                    </div>
                  </article>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
