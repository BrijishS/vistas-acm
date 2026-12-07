"use client";

import Image from "next/image";
import { useState } from "react";
import type { TeamMember } from "@/data/team";

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter((part) => !/^(mr|ms|mrs|dr)\.?$/i.test(part))
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

export default function TeamMemberPortrait({
  member,
  className,
  priority = false,
  transparentBackground = false,
}: {
  member: TeamMember;
  className: string;
  priority?: boolean;
  transparentBackground?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageSource =
    member.image && member.showPortrait !== false && !imageFailed
      ? member.image
      : null;

  return (
    <div
      className={`group/portrait relative overflow-hidden ${transparentBackground ? "bg-transparent" : "bg-[#070B12]"} ${className}`}
    >
      <div
        aria-hidden={Boolean(imageSource)}
        role={imageSource ? undefined : "img"}
        aria-label={
          imageSource ? undefined : `Portrait not available for ${member.name}`
        }
        className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(145deg,#13243A,#080B12_72%)]"
      >
        <span className="font-display text-5xl font-semibold tracking-tight text-[#F8F7FF] sm:text-6xl">
          {getInitials(member.name)}
        </span>
        <span className="absolute bottom-3 px-2 text-center font-mono text-[8px] uppercase tracking-[0.16em] text-[#D5DEEA]/60">
          {imageSource ? "VISTAS ACM / TEAM" : "Portrait not available"}
        </span>
      </div>
      {imageSource && (
        <Image
          src={imageSource}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 z-10 h-full w-full object-contain object-bottom transition-transform duration-500 group-hover/portrait:scale-[1.02] motion-reduce:transition-none"
        />
      )}
      {!imageSource && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-white/[0.08]"
        />
      )}
    </div>
  );
}
