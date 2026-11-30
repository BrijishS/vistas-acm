"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems } from "@/data/gallery";
import NeuralBg from "@/components/ui/NeuralBg";
import { FadeUp } from "@/components/ui/Animated";

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const categories = ["All moments", ...Array.from(new Set(galleryItems.map((g) => g.category)))];
  const [activeCategory, setActiveCategory] = useState("All moments");
  const filtered = activeCategory === "All moments" ? galleryItems : galleryItems.filter((g) => g.category === activeCategory);

  return (
    <div className="bg-[#020817] text-[#f2f7ff] min-h-screen">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <NeuralBg opacity={0.3} />
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-50" aria-hidden />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Gallery</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Moments<br /><span className="gradient-blue">together.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#9aacc4] max-w-2xl leading-relaxed">
              A visual archive of the people, ideas, and projects that make up the chapter.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 bg-[#020817]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest mb-1">THE VISTAS ACM ARCHIVE</p>
              <h2 className="font-heading font-semibold text-xl text-white">Frames of what we do.</h2>
            </div>
            <span className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest">
              {filtered.length.toString().padStart(2, "0")} MEMORIES
            </span>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-all duration-200 ${
                    activeCategory === cat
                      ? "border-[#19a8ff] text-[#19a8ff] bg-[rgba(25,168,255,0.08)]"
                      : "border-[rgba(150,200,255,0.12)] text-[#9aacc4] hover:border-[rgba(25,168,255,0.3)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <FadeUp>
              <div className="glass-card rounded-2xl p-16 text-center">
                <div className="w-12 h-12 mx-auto mb-6 rounded-xl border border-[rgba(25,168,255,0.2)] flex items-center justify-center">
                  <span className="font-mono text-[#19a8ff]">◫</span>
                </div>
                <h3 className="font-heading font-semibold text-xl text-white mb-3">THE ARCHIVE IS TAKING SHAPE</h3>
                <p className="font-body text-[#9aacc4] text-sm max-w-sm mx-auto leading-relaxed">
                  Published photographs will appear here as the chapter adds them through the gallery manager.
                </p>
                <p className="font-mono text-[9px] text-[#6b8aaa] mt-4">00 memories in the archive.</p>
              </div>
            </FadeUp>
          ) : (
            <>
              <p className="font-mono text-[9px] text-[#19a8ff] mb-6 uppercase tracking-widest">SELECT A FRAME TO EXPAND ↗</p>
              <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setLightbox(item.src)}
                    className="break-inside-avoid rounded-xl overflow-hidden cursor-pointer group relative"
                  >
                    <img src={item.src} alt={item.alt} className="w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-3 opacity-0 group-hover:opacity-100">
                      <p className="font-mono text-[9px] text-white uppercase tracking-widest">{item.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6 cursor-zoom-out"
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox}
              alt="Gallery photo"
              className="max-w-full max-h-[90vh] rounded-xl object-contain"
            />
            <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-white/70 hover:text-white text-3xl transition-colors">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
