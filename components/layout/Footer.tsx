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
    <footer className="relative border-t border-[rgba(150,200,255,0.08)] bg-[#040d1e] overflow-hidden">
      {/* Background watermark */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span className="font-display font-black text-[18vw] text-white/[0.015] uppercase tracking-widest leading-none">
          VISTAS
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 group mb-4">
              <div className="w-9 h-9 rounded-lg border border-[rgba(25,168,255,0.4)] flex items-center justify-center">
                <span className="font-mono text-xs text-[#19a8ff] font-medium">ACM</span>
              </div>
              <div>
                <span className="font-heading font-semibold text-sm text-[#f2f7ff] leading-none block">
                  VISTAS ACM
                </span>
                <span className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest">
                  Student Chapter
                </span>
              </div>
            </Link>
            <p className="font-body text-sm text-[#6b8aaa] leading-relaxed mt-4 max-w-xs">
              A student community at Vels Institute of Science, Technology and
              Advanced Studies, Chennai. Chartered May 2025.
            </p>
            <a
              href="https://www.instagram.com/vistas_acm/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors link-underline"
            >
              Instagram ↗
            </a>
          </div>

          {/* Nav links */}
          <div>
            <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest mb-4">
              Navigation
            </p>
            <ul className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-[#9aacc4] hover:text-[#f2f7ff] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Chapter info */}
          <div>
            <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest mb-4">
              Chapter Info
            </p>
            <ul className="flex flex-col gap-3 text-sm font-body text-[#9aacc4]">
              <li>
                <span className="block font-mono text-[10px] text-[#6b8aaa] uppercase tracking-wider mb-0.5">Institution</span>
                Vels Institute of Science, Technology and Advanced Studies
              </li>
              <li>
                <span className="block font-mono text-[10px] text-[#6b8aaa] uppercase tracking-wider mb-0.5">Location</span>
                Chennai, India
              </li>
              <li>
                <span className="block font-mono text-[10px] text-[#6b8aaa] uppercase tracking-wider mb-0.5">Chartered</span>
                May 2025
              </li>
              <li>
                <span className="block font-mono text-[10px] text-[#6b8aaa] uppercase tracking-wider mb-0.5">Faculty Contact</span>
                <a
                  href="mailto:nudayakumar.se@vistas.ac.in"
                  className="text-[#19a8ff] hover:text-white transition-colors"
                >
                  nudayakumar.se@vistas.ac.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[rgba(150,200,255,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest">
            © 2025 VISTAS ACM · Build / Lead / Create / Connect
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest hover:text-[#19a8ff] transition-colors"
            >
              Join the chapter ↗
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
