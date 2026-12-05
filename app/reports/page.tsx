import type { Metadata } from "next";
import ActivityReportsPageContent from "@/components/pages/ActivityReportsPage";

export const metadata: Metadata = {
  title: "Activity Reports · VISTAS ACM",
  description:
    "Read published activity reports from the VISTAS ACM Student Chapter.",
};

export default function ActivityReportsRoute() {
  return <ActivityReportsPageContent />;
}
