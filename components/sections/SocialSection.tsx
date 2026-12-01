"use client";

import { FadeUp } from "@/components/ui/Animated";

export default function SocialSection() {
  return (
    <section className="liquid-light py-28 sm:py-36 bg-[#0B0815] relative overflow-hidden">
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden
      >
        <div
          className="w-[600px] h-[400px] rounded-full opacity-50"
          style={{ background: "radial-gradient(ellipse at center, rgba(155,92,255,0.08) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <FadeUp className="flex items-center justify-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#9B5CFF] uppercase tracking-[0.5em]">07 / Social Connect</span>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white mb-6">
            Follow the <span className="gradient-neon">journey.</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="font-body text-[#C5BFD0] text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Discover our latest workshops, events, projects, behind-the-scenes
            moments, and everything happening at VISTAS ACM.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <a
            href="https://www.instagram.com/vistas_acm/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block glass-card rounded-2xl p-8 max-w-sm mx-auto group hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" width="18" height="18" aria-hidden>
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-mono text-[9px] text-[#A69AB5] uppercase tracking-widest">Instagram</p>
                <p className="font-heading font-semibold text-white text-sm">@vistas_acm</p>
              </div>
            </div>
            <p className="font-body text-[#C5BFD0] text-sm leading-relaxed text-left mb-4">
              Life at VISTAS. Workshops. Ideas. People. Possibilities.
            </p>
            <span className="font-mono text-xs text-[#9B5CFF] group-hover:text-white transition-colors uppercase tracking-widest">
              Follow on Instagram ↗
            </span>
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
