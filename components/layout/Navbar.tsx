"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Domains", href: "/domains" },
  { label: "Events", href: "/events" },
  { label: "Projects", href: "/projects" },
  { label: "Our Crew", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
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
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl rounded-2xl transition-all duration-500 ${
          scrolled
            ? "glass shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
            : "bg-transparent"
        }`}
        aria-label="Primary navigation"
      >
        <div className="flex items-center justify-between px-5 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg border border-[rgba(25,168,255,0.4)] flex items-center justify-center transition-all duration-300 group-hover:border-[#19a8ff] group-hover:shadow-[0_0_12px_rgba(25,168,255,0.4)]">
              <span className="font-mono text-xs text-[#19a8ff] font-medium">
                ACM
              </span>
            </div>
            <div>
              <span className="font-heading font-semibold text-sm text-[#f2f7ff] leading-none block">
                VISTAS ACM
              </span>
              <span className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest">
                Student Chapter
              </span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-[#9aacc4] hover:text-[#f2f7ff] transition-colors duration-200 link-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#19a8ff] hover:bg-[#087bff] text-[#020817] font-heading font-semibold text-xs transition-all duration-300 hover:shadow-[0_0_20px_rgba(25,168,255,0.4)]"
            >
              Join ACM
              <span className="text-xs">↗</span>
            </Link>

            <button
              className="lg:hidden p-2 text-[#9aacc4] hover:text-[#f2f7ff] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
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

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 glass flex flex-col pt-24 pb-10 px-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1 mt-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-[rgba(150,200,255,0.08)] font-heading text-xl text-[#f2f7ff] hover:text-[#19a8ff] transition-colors"
                  >
                    {link.label}
                    <span className="text-[#19a8ff] text-sm">→</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center px-6 py-3 rounded-xl bg-[#19a8ff] text-[#020817] font-heading font-semibold transition-all duration-300"
              >
                Join ACM ↗
              </Link>
            </div>
            <div className="mt-auto flex items-center gap-2 text-[#6b8aaa]">
              <a
                href="https://www.instagram.com/vistas_acm/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs hover:text-[#19a8ff] transition-colors"
              >
                @vistas_acm
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
