import type { Metadata } from "next";
import GalleryPageContent from "@/components/pages/GalleryPage";
export const metadata: Metadata = {
  title: "Gallery · VISTAS ACM",
  description: "A visual archive of the people, ideas, and projects at VISTAS ACM, Vels Institute, Chennai.",
};
export default function GalleryPage() { return <GalleryPageContent />; }
