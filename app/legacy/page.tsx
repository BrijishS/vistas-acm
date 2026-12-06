import type { Metadata } from "next";
import LegacyPageContent from "@/components/pages/LegacyPage";

export const metadata: Metadata = {
  title: "ACM Legacy · VISTAS ACM",
  description:
    "Explore verified milestones in the history of the VISTAS ACM Student Chapter.",
};

export default function LegacyPage() {
  return <LegacyPageContent />;
}
