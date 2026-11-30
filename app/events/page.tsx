import type { Metadata } from "next";
import EventsPageContent from "@/components/pages/EventsPage";
export const metadata: Metadata = {
  title: "Events · VISTAS ACM",
  description: "Workshops, talks, and community moments organized by the VISTAS ACM Student Chapter at VISTAS, Chennai.",
};
export default function EventsPage() { return <EventsPageContent />; }
