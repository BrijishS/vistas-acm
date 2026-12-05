import type { Metadata } from "next";
import TeamPageContent from "@/components/pages/TeamPage";
export const metadata: Metadata = {
  title: "Our Team · VISTAS ACM",
  description: "Meet the people leading and supporting the VISTAS ACM Student Chapter at Vels Institute, Chennai.",
};
export default function TeamPage() { return <TeamPageContent />; }
