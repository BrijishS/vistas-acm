"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import NeuralBg from "@/components/ui/NeuralBg";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#020817]">
      <NeuralBg opacity={0.5} />
      <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(25,168,255,0.06) 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-6 h-px bg-[#19a8ff]" />
          <span className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em]">
            VISTAS ACM · IDEAS INTO IMPACT
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="font-display font-black text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-tight text-white mb-8"
        >
          ENGINEERING
          <br />
          <span className="gradient-blue">THE FUTURE.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
          className="font-body text-lg sm:text-xl text-[#9aacc4] leading-relaxed max-w-2xl mb-12"
        >
          A community of innovators, developers and technology enthusiasts
          shaping tomorrow through knowledge, collaboration and innovation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          className="flex flex-wrap gap-4"
        >
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#19a8ff] hover:bg-[#087bff] text-[#020817] font-heading font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(25,168,255,0.4)] hover:-translate-y-0.5"
          >
            Explore ACM <span>↗</span>
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[rgba(25,168,255,0.3)] text-[#f2f7ff] font-heading font-semibold text-sm hover:border-[#19a8ff] hover:bg-[rgba(25,168,255,0.05)] transition-all duration-300"
          >
            Discover Events <span className="text-[#19a8ff]">→</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="mt-20 pt-8 border-t border-[rgba(150,200,255,0.08)] grid grid-cols-3 gap-6 max-w-md"
        >
          {[
            { value: "10", label: "Team Members" },
            { value: "5", label: "Tech Domains" },
            { value: "∞", label: "Ideas" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display font-black text-3xl sm:text-4xl text-[#19a8ff]">{stat.value}</p>
              <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[rgba(25,168,255,0.5)] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
