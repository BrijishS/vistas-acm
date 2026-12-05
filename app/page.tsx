import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import TeamSection from "@/components/sections/TeamSection";
import DomainsSection from "@/components/sections/DomainsSection";
import EventsSection from "@/components/sections/EventsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AnnouncementsSection from "@/components/sections/AnnouncementsSection";
import LearningResourcesSection from "@/components/sections/LearningResourcesSection";
import LegacySection from "@/components/sections/LegacySection";
import MembershipSection from "@/components/sections/MembershipSection";
import SocialSection from "@/components/sections/SocialSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TeamSection />
      <DomainsSection />
      <EventsSection />
      <AnnouncementsSection />
      <ProjectsSection />
      <LegacySection />
      <LearningResourcesSection />
      <MembershipSection />
      <SocialSection />
    </>
  );
}
