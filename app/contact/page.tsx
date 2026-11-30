import type { Metadata } from "next";
import ContactPageContent from "@/components/pages/ContactPage";
export const metadata: Metadata = {
  title: "Contact · VISTAS ACM",
  description: "Get in touch with the VISTAS ACM Student Chapter. Have a question, event idea, or project to share?",
};
export default function ContactPage() { return <ContactPageContent />; }
