"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

const EXIT_DURATION_MS = 100;
const NAVIGATION_RECOVERY_MS = 1200;

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const navigationTimerRef = useRef<number | null>(null);
  const recoveryTimerRef = useRef<number | null>(null);
  const navigationPendingRef = useRef(false);
  const motionPage = pathname === "/" ? "home" : pathname.split("/")[1] || "home";

  useEffect(() => {
    const body = document.body;
    body.classList.remove("route-transition-exiting");
    navigationPendingRef.current = false;
    if (navigationTimerRef.current !== null) {
      window.clearTimeout(navigationTimerRef.current);
      navigationTimerRef.current = null;
    }
    if (recoveryTimerRef.current !== null) {
      window.clearTimeout(recoveryTimerRef.current);
      recoveryTimerRef.current = null;
    }

    return () => {
      body.classList.remove("route-transition-exiting");
      navigationPendingRef.current = false;
      if (navigationTimerRef.current !== null) {
        window.clearTimeout(navigationTimerRef.current);
      }
      if (recoveryTimerRef.current !== null) {
        window.clearTimeout(recoveryTimerRef.current);
      }
    };
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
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

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a");
      if (
        !link ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self") ||
        link.dataset.pageTransition === "skip"
      ) {
        return;
      }

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;

      if (navigationPendingRef.current) {
        event.preventDefault();
        return;
      }

      if (destination.pathname === window.location.pathname) return;

      event.preventDefault();
      navigationPendingRef.current = true;

      const navigate = () => {
        navigationTimerRef.current = null;
        router.push(
          `${destination.pathname}${destination.search}${destination.hash}`,
        );
        recoveryTimerRef.current = window.setTimeout(() => {
          document.body.classList.remove("route-transition-exiting");
          navigationPendingRef.current = false;
          recoveryTimerRef.current = null;
        }, NAVIGATION_RECOVERY_MS);
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        navigate();
        return;
      }

      document.body.classList.add("route-transition-exiting");
      navigationTimerRef.current = window.setTimeout(
        navigate,
        EXIT_DURATION_MS,
      );
    };

    const handlePopState = () => {
      if (navigationTimerRef.current !== null) {
        window.clearTimeout(navigationTimerRef.current);
        navigationTimerRef.current = null;
      }
      if (recoveryTimerRef.current !== null) {
        window.clearTimeout(recoveryTimerRef.current);
        recoveryTimerRef.current = null;
      }
      navigationPendingRef.current = false;
      document.body.classList.remove("route-transition-exiting");
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [router]);

  return (
    <div className="page-transition-shell" data-page-motion={motionPage}>
      {children}
    </div>
  );
}
