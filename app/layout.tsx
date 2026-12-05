import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalCinematicBackground from "@/components/ui/GlobalCinematicBackground";
import { IntroProvider } from "@/components/providers/IntroProvider";
import { MotionConfig } from "framer-motion";

export const metadata: Metadata = {
  title: "VISTAS ACM · STUDENT CHAPTER",
  description:
    "VISTAS ACM Student Chapter at Vels Institute of Science, Technology and Advanced Studies, Chennai. Explore computing, build practical skills and create through shared experiences.",
  keywords: [
    "VISTAS ACM",
    "ACM Student Chapter",
    "Vels Institute",
    "VISTAS",
    "Chennai",
    "Computer Science",
    "Technology",
  ],
  openGraph: {
    title: "VISTAS ACM · STUDENT CHAPTER",
    description: "Ideas into Impact. Build. Lead. Create. Connect.",
    type: "website",
  },
  icons: {
    icon: "/images/vistas-acm-blue-logo-transparent.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Sora:wght@300;400;600;700;800&family=Inter:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="text-[#F8F7FF] antialiased">
        <MotionConfig reducedMotion="user">
          <GlobalCinematicBackground />
          <div className="site-content">
            <IntroProvider>
              <SmoothScrollProvider>
                <Navbar />
                <main>{children}</main>
                <Footer />
              </SmoothScrollProvider>
            </IntroProvider>
          </div>
        </MotionConfig>
      </body>
    </html>
  );
}
