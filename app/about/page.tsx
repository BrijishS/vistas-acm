import type { Metadata } from "next";
import AboutPageContent from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About · VISTAS ACM",
  description:
    "Learn about the VISTAS ACM Student Chapter at Vels Institute of Science, Technology and Advanced Studies, Chennai. Our mission, vision, and community.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
