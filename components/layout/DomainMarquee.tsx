"use client";

import { domains } from "@/data/domains";

const MARQUEE_TERMS = [
  "ARTIFICIAL INTELLIGENCE",
  "MACHINE LEARNING",
  domains[1].name.toUpperCase(),
  "WEB DEVELOPMENT",
  domains[3].name.toUpperCase(),
  domains[4].name.toUpperCase(),
  domains[5].name.toUpperCase(),
  "INNOVATION",
  "TECHNOLOGY",
  "VISTAS ACM",
] as const;

function MarqueeSequence({ isClone = false }: { isClone?: boolean }) {
  return (
    <ul
      aria-hidden={isClone || undefined}
      className={`domain-marquee-group flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2.5 ${
        isClone ? "domain-marquee-clone motion-reduce:hidden" : ""
      }`}
    >
      {MARQUEE_TERMS.map((term) => (
        <li
          key={`${isClone ? "clone" : "primary"}-${term}`}
          className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10"
        >
          <span className="whitespace-nowrap font-display text-[1.05rem] font-semibold uppercase leading-none tracking-[0.07em] text-white sm:text-xl md:text-[1.4rem]">
            {term}
          </span>
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[#28B8FF] shadow-[0_0_8px_rgba(40,184,255,0.6)]"
          />
        </li>
      ))}
    </ul>
  );
}

export default function DomainMarquee() {
  return (
    <div
      role="region"
      aria-label="VISTAS ACM computing domains and focus areas"
      className="domain-marquee relative z-20 mt-[65px] w-full overflow-hidden border-y border-[#28B8FF]/20 bg-gradient-to-r from-[#092544] via-[#0D3561] to-[#092544] py-3 sm:mt-[69px] sm:py-3.5"
    >
      <div className="domain-marquee-track flex w-max items-center motion-reduce:w-full motion-reduce:animate-none motion-reduce:transform-none">
        <MarqueeSequence />
        <MarqueeSequence isClone />
      </div>
    </div>
  );
}
