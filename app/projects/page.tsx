import type { Metadata } from "next";
import ProjectsPageContent from "@/components/pages/ProjectsPage";
export const metadata: Metadata = {
  title: "Projects · VISTAS ACM",
  description: "A showcase of experiments, tools, and collaborative work from the VISTAS ACM student community.",
};
export default function ProjectsPage() { return <ProjectsPageContent />; }
