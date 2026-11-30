import type { Metadata } from "next";
import TeamPageContent from "@/components/pages/TeamPage";
export const metadata: Metadata = {
  title: "Our Crew · VISTAS ACM",
  description: "Meet the 10-member team behind VISTAS ACM. Executive council, technical heads, and committee members at Vels Institute, Chennai.",
};
export default function TeamPage() { return <TeamPageContent />; }
