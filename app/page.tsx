"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import DomainsSection from "@/components/sections/DomainsSection";
import EventsSection from "@/components/sections/EventsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TeamSection from "@/components/sections/TeamSection";
import LegacySection from "@/components/sections/LegacySection";
import MembershipSection from "@/components/sections/MembershipSection";
import SocialSection from "@/components/sections/SocialSection";

const AtmosphericIntro = dynamic(() => import("@/components/intro/AtmosphericIntro"), { ssr: false });

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {!introComplete && <AtmosphericIntro onComplete={() => setIntroComplete(true)} />}
      <div className={`transition-opacity duration-700 ${introComplete ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <HeroSection />
        <AboutSection />
        <DomainsSection />
        <EventsSection />
        <ProjectsSection />
        <TeamSection />
        <LegacySection />
        <MembershipSection />
        <SocialSection />
      </div>
    </>
  );
}
