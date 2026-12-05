import type { Metadata } from "next";
import CoursesPageContent from "@/components/pages/CoursesPage";

export const metadata: Metadata = {
  title: "Courses & Workshops · VISTAS ACM",
  description:
    "Explore confirmed courses and workshops from the VISTAS ACM Student Chapter.",
};

export default function CoursesRoute() {
  return <CoursesPageContent />;
}
