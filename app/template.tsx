"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const motionPage = pathname === "/" ? "home" : pathname.split("/")[1] || "home";

  useEffect(() => {
    const body = document.body;
    body.classList.remove(
      "route-transition-active",
      "dashboard-route-transition-active",
    );
    let timeoutId: number | undefined;
    const frameId = window.requestAnimationFrame(() => {
      body.classList.add("route-transition-active");
      if (pathname === "/admin") {
        body.classList.add("dashboard-route-transition-active");
      }
      timeoutId = window.setTimeout(
        () =>
          body.classList.remove(
            "route-transition-active",
            "dashboard-route-transition-active",
          ),
        pathname === "/admin" ? 620 : 420,
      );
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      body.classList.remove(
        "route-transition-active",
        "dashboard-route-transition-active",
      );
    };
  }, [pathname]);

  return (
    <div className="page-transition-shell" data-page-motion={motionPage}>
      {children}
    </div>
  );
}
