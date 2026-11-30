import type { Metadata } from "next";
import DomainsPageContent from "@/components/pages/DomainsPage";
export const metadata: Metadata = {
  title: "Domains · VISTAS ACM",
  description: "Explore computing domains at VISTAS ACM: AI & ML, Web Development, Cybersecurity, Data & Cloud, and Emerging Technologies.",
};
export default function DomainsPage() { return <DomainsPageContent />; }
