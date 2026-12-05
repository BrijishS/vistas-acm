"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Events", href: "/events" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const moreLinks = [
  { label: "Newsroom", href: "/news" },
  { label: "Technical Domains", href: "/domains" },
  { label: "Courses / Workshops", href: "/courses" },
  { label: "Activity Reports", href: "/reports" },
];

const mobileLinks = [
  ...primaryLinks.slice(0, 4),
  moreLinks[0],
  moreLinks[1],
  primaryLinks[4],
  moreLinks[2],
  primaryLinks[5],
  primaryLinks[6],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 rounded-2xl transition-all duration-300 ${
          scrolled
            ? "glass shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "border border-transparent bg-transparent"
        }`}
        aria-label="Primary navigation"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
          <Link
            href="/"
            aria-label="VISTAS ACM Student Chapter home"
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <Image
              src="/images/vistas-acm-blue-logo.jpg"
              alt=""
              width={500}
              height={500}
              sizes="(min-width: 640px) 44px, 40px"
              priority
              className="h-10 w-10 shrink-0 mix-blend-screen object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-11 sm:w-11"
            />
            <span className="flex flex-col leading-none">
              <span className="font-heading text-sm font-semibold tracking-tight text-[#F8F7FF] transition-colors group-hover:text-[#7DD3FC]">
                VISTAS ACM
              </span>
              <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-[#A7DFFF]">
                Student Chapter
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline whitespace-nowrap px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C8C5D5] transition-colors hover:text-[#7DD3FC]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="relative">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center gap-1 whitespace-nowrap px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C8C5D5] transition-colors hover:text-[#7DD3FC] [&::-webkit-details-marker]:hidden">
                  More
                  <span aria-hidden className="text-[9px] transition-transform group-open:rotate-180">⌄</span>
                </summary>
                <ul className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-[rgba(200,197,213,0.12)] bg-[#0B0815]/95 p-2 shadow-xl backdrop-blur-xl">
                  {moreLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={(event) => {
                          const menu = event.currentTarget.closest("details");
                          if (menu) menu.open = false;
                        }}
                        className="block rounded-lg px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#C8C5D5] transition-colors hover:bg-white/[0.04] hover:text-[#7DD3FC]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          </ul>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/#membership"
              className="hidden items-center gap-1.5 rounded-lg bg-[#28B8FF] px-4 py-2 font-heading text-xs font-semibold text-[#07111F] transition-colors hover:bg-[#7DD3FC] sm:flex"
            >
              Join ACM <span aria-hidden>↗</span>
            </Link>
            <button
              type="button"
              className="rounded-lg p-2 text-[#C8C5D5] transition-colors hover:text-[#7DD3FC] xl:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-navigation" : undefined}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <>
                    <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="glass fixed inset-0 z-40 flex flex-col overflow-y-auto px-6 pb-8 pt-24 xl:hidden"
          >
            <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2">
              {mobileLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.025 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-b border-[rgba(200,197,213,0.08)] py-3.5 font-heading text-lg text-[#F8F7FF] transition-colors hover:text-[#7DD3FC]"
                  >
                    {link.label}
                    <span aria-hidden className="text-sm text-[#28B8FF]">→</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link
              href="/#membership"
              onClick={() => setMenuOpen(false)}
              className="mt-6 block w-full rounded-xl bg-[#28B8FF] px-6 py-3.5 text-center font-heading font-semibold text-[#07111F] transition-colors hover:bg-[#7DD3FC]"
            >
              Join ACM ↗
            </Link>
            <a
              href="https://www.instagram.com/vistas_acm/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto pt-8 font-mono text-xs text-[#C8C5D5] transition-colors hover:text-[#8B35FF]"
            >
              @vistas_acm ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
