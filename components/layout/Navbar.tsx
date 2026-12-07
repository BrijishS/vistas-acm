"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  useIntroComplete,
  useReplayIntro,
} from "@/components/providers/IntroProvider";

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
  { label: "ACM Legacy", href: "/legacy" },
  { label: "Newsroom", href: "/news" },
  { label: "Technical Domains", href: "/domains" },
  { label: "Courses / Workshops", href: "/courses" },
  { label: "Activity Reports", href: "/reports" },
  { label: "Dashboard", href: "/admin" },
];

const mobileLinks = [
  ...primaryLinks.slice(0, 4),
  moreLinks[0],
  moreLinks[1],
  moreLinks[2],
  primaryLinks[4],
  moreLinks[3],
  moreLinks[4],
  primaryLinks[5],
  primaryLinks[6],
  moreLinks[5],
];

function isRouteActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const prefersReducedMotion = useReducedMotion() === true;
  const introComplete = useIntroComplete();
  const replayIntro = useReplayIntro();
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreMenuId = useId();
  const moreRootRef = useRef<HTMLLIElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreMenuRef = useRef<HTMLUListElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const isMoreActive = moreLinks.some((link) =>
    isRouteActive(pathname, link.href),
  );

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    setMenuOpen(false);
    setMoreOpen(false);
    replayIntro();
  };

  useEffect(() => {
    let previousY = window.scrollY;
    let previousDirection = 0;
    let distanceInDirection = 0;
    const scrollThreshold = 8;

    const updateNavbarVisibility = () => {
      const currentY = window.scrollY;
      const delta = currentY - previousY;
      previousY = currentY;
      setNavbarScrolled(currentY > 0);

      if (currentY <= 0) {
        previousDirection = 0;
        distanceInDirection = 0;
        setNavbarVisible(true);
        return;
      }

      if (delta === 0) return;

      const direction = Math.sign(delta);
      if (direction !== previousDirection) {
        previousDirection = direction;
        distanceInDirection = 0;
      }

      distanceInDirection += Math.abs(delta);
      if (distanceInDirection < scrollThreshold) return;

      setNavbarVisible(direction < 0);
      distanceInDirection = 0;
    };

    window.addEventListener("scroll", updateNavbarVisibility, {
      passive: true,
    });
    const restoredScrollFrame =
      previousY > 0
        ? window.requestAnimationFrame(updateNavbarVisibility)
        : undefined;
    return () => {
      window.removeEventListener("scroll", updateNavbarVisibility);
      if (restoredScrollFrame !== undefined) {
        window.cancelAnimationFrame(restoredScrollFrame);
      }
    };
  }, []);

  useEffect(() => {
    let wasAtTop = window.scrollY <= 0;
    const closeMenusOnScroll = () => {
      const atTop = window.scrollY <= 0;
      if (wasAtTop && !atTop) {
        setMenuOpen(false);
        setMoreOpen(false);
      }
      wasAtTop = atTop;
    };

    window.addEventListener("scroll", closeMenusOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeMenusOnScroll);
  }, []);

  useEffect(() => {
    const closeMenusOnHistoryNavigation = () => {
      setMenuOpen(false);
      setMoreOpen(false);
    };

    window.addEventListener("popstate", closeMenusOnHistoryNavigation);
    return () =>
      window.removeEventListener("popstate", closeMenusOnHistoryNavigation);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !moreRootRef.current?.contains(event.target)
      ) {
        setMoreOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [moreOpen]);

  const focusFirstMoreLink = () => {
    window.requestAnimationFrame(() => {
      moreMenuRef.current
        ?.querySelector<HTMLAnchorElement>('[role="menuitem"]')
        ?.focus();
    });
  };

  const handleMoreMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setMoreOpen(false);
      moreButtonRef.current?.focus();
      return;
    }

    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLAnchorElement>(
        '[role="menuitem"]',
      ),
    );
    if (items.length === 0) return;

    const currentIndex = items.findIndex(
      (item) => item === document.activeElement,
    );
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : (currentIndex +
              (event.key === "ArrowDown" ? 1 : -1) +
              items.length) %
            items.length;
    items[nextIndex]?.focus();
  };

  return (
    <>
      <nav
        className={`site-navbar fixed inset-x-0 top-0 z-50 w-full max-w-none border-b border-transparent ${
          navbarScrolled ? "site-navbar--scrolled" : ""
        } ${introComplete ? "" : "site-navbar--intro-pending"} ${
          navbarVisible ? "site-navbar--visible" : "site-navbar--hidden"
        }`}
        aria-label="Primary navigation"
        inert={!navbarVisible}
      >
        <div className="mx-auto flex w-[calc(100%-2rem)] max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 max-[359px]:gap-x-2 max-[359px]:px-2 sm:px-5 xl:flex-nowrap xl:gap-4">
          <Link
            href="/"
            aria-label="Replay the VISTAS ACM introduction and go to home"
            data-page-transition="skip"
            onClick={handleBrandClick}
            className="group order-1 flex shrink-0 items-center gap-2.5 max-[359px]:gap-1.5 sm:gap-3"
          >
            <Image
              src="/images/vistas-acm-blue-logo-transparent.png"
              alt=""
              width={442}
              height={374}
              sizes="(min-width: 640px) 44px, 40px"
              loading="eager"
              className="h-10 w-10 shrink-0 object-contain max-[359px]:h-8 max-[359px]:w-8 sm:h-11 sm:w-11"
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

          <ul className="order-3 hidden w-full flex-nowrap items-center justify-between gap-0.5 py-1 sm:gap-1 sm:py-1.5 xl:order-2 xl:flex xl:w-auto xl:gap-0.5 xl:py-0">
            {primaryLinks.map((link) => {
              const isActive = isRouteActive(pathname, link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => {
                      setMenuOpen(false);
                      setMoreOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative whitespace-nowrap px-0 py-1 font-mono text-[8px] uppercase tracking-[0.04em] transition-colors hover:text-[#7DD3FC] sm:px-1.5 sm:py-2 sm:text-[9px] sm:tracking-[0.1em] xl:px-2.5 xl:text-[10px] xl:tracking-[0.12em] ${
                      isActive ? "text-[#A7DFFF]" : "text-[#D5DEEA]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 520, damping: 38 }
                        }
                        aria-hidden="true"
                        className="absolute inset-x-1 bottom-0 h-px bg-[#28B8FF] shadow-[0_0_8px_rgba(40,184,255,0.35)] xl:inset-x-2.5"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
            <li
              ref={moreRootRef}
              className="relative"
              onBlur={(event) => {
                if (
                  !(event.relatedTarget instanceof Node) ||
                  !event.currentTarget.contains(event.relatedTarget)
                ) {
                  setMoreOpen(false);
                }
              }}
            >
              <button
                ref={moreButtonRef}
                type="button"
                aria-haspopup="menu"
                aria-expanded={moreOpen}
                aria-controls={moreOpen ? moreMenuId : undefined}
                aria-current={isMoreActive ? "page" : undefined}
                onClick={() => setMoreOpen((open) => !open)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setMoreOpen(true);
                    focusFirstMoreLink();
                  }
                }}
                className={`relative flex cursor-pointer items-center gap-0.5 whitespace-nowrap px-0 py-1 font-mono text-[8px] uppercase tracking-[0.04em] transition-colors hover:text-[#7DD3FC] sm:gap-1 sm:px-1.5 sm:py-2 sm:text-[9px] sm:tracking-[0.1em] xl:px-2.5 xl:text-[10px] xl:tracking-[0.12em] ${
                  isMoreActive ? "text-[#A7DFFF]" : "text-[#D5DEEA]"
                }`}
              >
                More
                <span
                  aria-hidden="true"
                  className={`text-[9px] transition-transform duration-200 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                >
                  ⌄
                </span>
                {isMoreActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 520, damping: 38 }
                    }
                    aria-hidden="true"
                    className="absolute inset-x-1 bottom-0 h-px bg-[#28B8FF] shadow-[0_0_8px_rgba(40,184,255,0.35)] xl:inset-x-2.5"
                  />
                )}
              </button>
              <AnimatePresence initial={false}>
                {moreOpen && (
                  <motion.ul
                    ref={moreMenuRef}
                    id={moreMenuId}
                    role="menu"
                    aria-label="More pages"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: -6, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: -4, scale: 0.98 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.16, ease: "easeOut" }
                    }
                    onKeyDown={handleMoreMenuKeyDown}
                    className="absolute right-0 top-full mt-2 w-56 origin-top-right rounded-xl border border-[rgba(200,197,213,0.12)] bg-[#101B2B]/95 p-2 shadow-xl backdrop-blur-xl"
                  >
                    {moreLinks.map((link) => (
                      <li key={link.href} role="none">
                        <Link
                          href={link.href}
                          role="menuitem"
                          onClick={() => setMoreOpen(false)}
                          className={`block rounded-lg px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors hover:bg-white/[0.04] hover:text-[#7DD3FC] ${
                            isRouteActive(pathname, link.href)
                              ? "text-[#A7DFFF]"
                              : "text-[#D5DEEA]"
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          </ul>

          <div className="order-2 flex shrink-0 items-center gap-2 max-[359px]:gap-1 sm:gap-3 xl:order-3">
            <Link
              href="/#membership"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-1 rounded-lg bg-[#28B8FF] px-2.5 py-2 font-heading text-[10px] font-semibold text-[#07111F] transition-colors hover:bg-[#7DD3FC] max-[359px]:px-2 sm:gap-1.5 sm:px-4 sm:text-xs"
            >
              Join ACM <span aria-hidden>↗</span>
            </Link>
            <button
              ref={mobileMenuButtonRef}
              type="button"
              className="rounded-lg border border-[rgba(200,197,213,0.12)] bg-white/[0.03] p-2 text-[#D5DEEA] transition-colors hover:bg-white/[0.06] hover:text-[#7DD3FC] max-[359px]:p-1.5 xl:hidden"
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
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            onKeyDown={(event: KeyboardEvent<HTMLElement>) => {
              if (event.key === "Escape") {
                setMenuOpen(false);
                mobileMenuButtonRef.current?.focus();
              }
            }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            className="glass fixed inset-0 z-40 flex flex-col overflow-y-auto px-6 pb-8 pt-24 xl:hidden"
          >
            <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2">
              {mobileLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : index * 0.025,
                    duration: prefersReducedMotion ? 0 : 0.18,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => {
                      setMenuOpen(false);
                      setMoreOpen(false);
                    }}
                    aria-current={isRouteActive(pathname, link.href) ? "page" : undefined}
                    className={`flex items-center justify-between border-b border-[rgba(200,197,213,0.08)] py-3.5 font-heading text-lg transition-colors hover:text-[#7DD3FC] ${
                      isRouteActive(pathname, link.href)
                        ? "text-[#A7DFFF]"
                        : "text-[#F8F7FF]"
                    }`}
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
              className="mt-auto pt-8 font-mono text-xs text-[#D5DEEA] transition-colors hover:text-[#7DD3FC]"
            >
              @vistas_acm ↗
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
