import type { Metadata } from "next";
import NewsroomPage from "@/components/pages/NewsroomPage";

export const metadata: Metadata = {
  title: "Newsroom | VISTAS ACM",
  description:
    "Verified announcements, technical articles, event reports and community updates from VISTAS ACM.",
};

export default function NewsPage() {
  return <NewsroomPage />;
}
