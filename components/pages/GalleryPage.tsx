"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { galleryItems as fallbackGalleryItems } from "@/data/gallery";
import { CreativeReveal, FadeUp } from "@/components/ui/Animated";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";
import { usePublicContent } from "@/components/hooks/usePublicContent";
import { mapPublicGalleryItem } from "@/lib/public-content";

export default function GalleryPage() {
  const {
    records: galleryItems,
    loading,
    error,
    configured,
  } = usePublicContent(
    "gallery_items",
    fallbackGalleryItems,
    mapPublicGalleryItem,
  );
  const categories = ["All moments", ...Array.from(new Set(galleryItems.map((g) => g.category)))];
  const [activeCategory, setActiveCategory] = useState("All moments");
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const filtered = useMemo(
    () =>
      activeCategory === "All moments"
        ? galleryItems
        : galleryItems.filter((g) => g.category === activeCategory),
    [activeCategory, galleryItems],
  );
  const lightboxIndex = filtered.findIndex((item) => item.id === lightboxId);
  const lightbox = lightboxIndex < 0 ? null : filtered[lightboxIndex];
  const isLightboxOpen = lightbox !== null;
  const prefersReducedMotion = useReducedMotion() === true;

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    return () => {
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!lightbox) return;

    const handleViewerKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setLightboxId(null);
        return;
      }
      if (filtered.length < 2) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightboxId(
          filtered[(lightboxIndex - 1 + filtered.length) % filtered.length].id,
        );
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightboxId(filtered[(lightboxIndex + 1) % filtered.length].id);
      }
    };
    window.addEventListener("keydown", handleViewerKeyDown);
    return () => window.removeEventListener("keydown", handleViewerKeyDown);
  }, [filtered, lightboxIndex, lightbox]);

  const selectRelativeImage = (offset: number) => {
    if (lightboxIndex < 0 || filtered.length < 2) return;
    const nextIndex =
      (lightboxIndex + offset + filtered.length) % filtered.length;
    setLightboxId(filtered[nextIndex].id);
  };

  return (
    <div className="bg-[#080B12] text-[#F8F7FF] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Gallery</p></FadeUp>
          <CreativeReveal variant="image" delay={0.04}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Moments<br /><span className="gradient-neon">together.</span>
            </h1>
          </CreativeReveal>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#D5DEEA] max-w-2xl leading-relaxed">
              A visual archive of the people, ideas, and projects that make up the chapter.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#080B12]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-1">THE VISTAS ACM ARCHIVE</p>
              <h2 className="font-heading font-semibold text-xl text-white">Frames of what we do.</h2>
            </div>
            <span className="font-mono text-[10px] text-[#D5DEEA] uppercase tracking-widest">
              {filtered.length.toString().padStart(2, "0")} FRAMES
            </span>
          </div>

          {error && (
            <p role="alert" className="mb-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.04] px-4 py-3 text-sm text-amber-100">
              Published gallery items could not be refreshed. Showing the available local content.
            </p>
          )}
          {configured === false && galleryItems.length === 0 && (
            <p role="status" className="mb-6 font-body text-sm text-[#B7C7DA]">
              Publishing gallery items requires the Supabase content service to be configured.
            </p>
          )}

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxId(null);
                  }}
                  aria-pressed={activeCategory === cat}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-all duration-200 ${
                    activeCategory === cat
                      ? "border-[#147DCC] text-[#147DCC] bg-[rgba(20,125,204,0.08)]"
                      : "border-[rgba(200,197,213,0.12)] text-[#D5DEEA] hover:border-[rgba(20,125,204,0.3)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {loading && galleryItems.length === 0 ? (
            <p role="status" className="py-12 text-center font-body text-sm text-[#B7C7DA]">
              Checking for published photographs…
            </p>
          ) : filtered.length === 0 ? (
            <FadeUp>
              <div className="glass-card rounded-3xl overflow-hidden grid lg:grid-cols-[0.9fr_1.1fr] min-h-[300px]">
                <div className="relative min-h-[220px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[rgba(200,197,213,0.1)] bg-[#13243A]">
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
                    <span className="font-display text-7xl text-[#7DD3FC]/80">◌</span>
                  </div>
                  <span className="absolute bottom-6 left-7 font-mono text-[9px] uppercase tracking-[0.25em] text-[#B7C7DA]">Gallery / Archive</span>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.22em] mb-4">Chapter archive</p>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-3">Frames of what we do.</h3>
                  <p className="font-body text-[#D8D2DF] text-sm max-w-lg leading-relaxed">
                    No photographs have been published yet. Images and categories will appear here as the chapter adds them.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,197,213,0.12)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-[#D5DEEA]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B7C7DA]" /> Archive awaiting images
                    </span>
                    <span className="font-mono text-[9px] text-[#AEBBCD]">{filtered.length.toString().padStart(2, "0")} frames available</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          ) : (
            <>
              <p className="font-mono text-[9px] text-[#147DCC] mb-6 uppercase tracking-widest">SELECT A FRAME TO EXPAND ↗</p>
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-5">
                <AnimatePresence mode="popLayout" initial={false}>
                {filtered.map((item, index) => (
                  <motion.div
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 1.025 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.985 }}
                    viewport={{ once: true, margin: "-64px 0px" }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : motionDurations.reveal,
                      delay: prefersReducedMotion ? 0 : Math.min(index * 0.035, 0.14),
                      ease: motionEase,
                    }}
                    className="h-full"
                  >
                  <button
                    type="button"
                    onClick={() => setLightboxId(item.id)}
                    aria-label={`Expand image: ${item.caption}`}
                    className="h-full w-full text-left rounded-2xl overflow-hidden cursor-zoom-in group relative border border-[rgba(200,197,213,0.12)] bg-[#13243A]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B12]/95 via-[#080B12]/55 to-transparent p-4 pt-12">
                      <p className="font-mono text-[9px] text-white uppercase tracking-widest">{item.caption}</p>
                    </div>
                  </button>
                  </motion.div>
                ))}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : motionDurations.modal,
              ease: motionEase,
            }}
            onClick={() => setLightboxId(null)}
            onKeyDown={(event) => {
              if (event.key !== "Tab") return;
              const focusable = Array.from(
                event.currentTarget.querySelectorAll<HTMLButtonElement>(
                  "button:not([disabled])",
                ),
              );
              if (focusable.length === 0) return;
              const first = focusable[0];
              const last = focusable[focusable.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
              }
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Expanded gallery image"
            className="fixed inset-0 z-50 bg-[#080B12]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <div
              className="relative flex max-h-full max-w-full items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.img
                key={lightbox.id}
                initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { scale: 0.96, opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : motionDurations.modal,
                  ease: motionEase,
                }}
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[86vh] max-w-full rounded-xl border border-[rgba(200,197,213,0.16)] object-contain shadow-[0_24px_100px_rgba(0,0,0,0.6)]"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => selectRelativeImage(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-[#7DD3FC] hover:text-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectRelativeImage(1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-[#7DD3FC] hover:text-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                  >
                    <span aria-hidden="true">→</span>
                  </button>
                </>
              )}
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setLightboxId(null)}
              aria-label="Close image"
              className="absolute right-5 top-5 h-11 w-11 rounded-full border border-white/20 bg-black/30 text-2xl text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] sm:right-8 sm:top-8"
            >
              ×
            </button>
            <p className="absolute bottom-5 left-5 right-5 text-center font-mono text-[10px] text-white/75 uppercase tracking-widest">{lightbox.caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
