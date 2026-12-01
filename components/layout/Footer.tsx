import Link from "next/link";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Domains", href: "/domains" },
  { label: "Events", href: "/events" },
  { label: "Projects", href: "/projects" },
  { label: "Our Crew", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer
      className="relative border-t border-[rgba(198,190,211,0.08)] bg-[#0B0815] overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 16% 12%, rgba(139,53,255,0.16), transparent 58%), radial-gradient(ellipse at 86% 76%, rgba(230,0,255,0.09), transparent 62%)",
      }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 group mb-4">
              <div className="w-9 h-9 rounded-lg border border-[rgba(155,92,255,0.4)] flex items-center justify-center">
                <span className="font-mono text-xs text-[#9B5CFF] font-medium">ACM</span>
              </div>
              <div>
                <span className="font-heading font-semibold text-sm text-[#F6F3FA] leading-none block">
                  NEON SYNDICATE
                </span>
                <span className="font-mono text-[9px] text-[#A69AB5] uppercase tracking-widest">
                  VISTAS ACM · STUDENT CHAPTER
                </span>
              </div>
            </Link>
            <p className="font-body text-sm text-[#A69AB5] leading-relaxed mt-4 max-w-xs">
              A student community at Vels Institute of Science, Technology and
              Advanced Studies, Chennai. Chartered May 2025.
            </p>
            <a
              href="https://www.instagram.com/vistas_acm/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 font-mono text-xs text-[#9B5CFF] hover:text-white transition-colors link-underline"
            >
              Instagram ↗
            </a>
          </div>

          {/* Nav links */}
          <div>
            <p className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest mb-4">
              Navigation
            </p>
            <ul className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-[#C5BFD0] hover:text-[#F6F3FA] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Chapter info */}
          <div>
            <p className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest mb-4">
              Chapter Info
            </p>
            <ul className="flex flex-col gap-3 text-sm font-body text-[#C5BFD0]">
              <li>
                <span className="block font-mono text-[10px] text-[#A69AB5] uppercase tracking-wider mb-0.5">Institution</span>
                Vels Institute of Science, Technology and Advanced Studies
              </li>
              <li>
                <span className="block font-mono text-[10px] text-[#A69AB5] uppercase tracking-wider mb-0.5">Location</span>
                Chennai, India
              </li>
              <li>
                <span className="block font-mono text-[10px] text-[#A69AB5] uppercase tracking-wider mb-0.5">Chartered</span>
                May 2025
              </li>
              <li>
                <span className="block font-mono text-[10px] text-[#A69AB5] uppercase tracking-wider mb-0.5">Faculty Contact</span>
                <a
                  href="mailto:nudayakumar.se@vistas.ac.in"
                  className="text-[#9B5CFF] hover:text-white transition-colors"
                >
                  nudayakumar.se@vistas.ac.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[rgba(198,190,211,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest">
            © {new Date().getFullYear()} VISTAS ACM · Build / Lead / Create / Connect
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest hover:text-[#9B5CFF] transition-colors"
            >
              Join the chapter ↗
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
