import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Events", href: "/events" },
  { label: "Newsroom", href: "/news" },
  { label: "Courses / Workshops", href: "/courses" },
  { label: "Projects", href: "/projects" },
  { label: "Activity Reports", href: "/reports" },
  { label: "Gallery", href: "/gallery" },
  { label: "Technical Domains", href: "/domains" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="VISTAS ACM Student Chapter home"
              className="mb-4 inline-flex items-center gap-3"
            >
              <Image
                src="/images/vistas-acm-blue-logo.jpg"
                alt=""
                width={500}
                height={500}
                sizes="44px"
                className="h-11 w-11 shrink-0 mix-blend-screen object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-heading text-sm font-semibold text-[#F8F7FF]">
                  VISTAS ACM
                </span>
                <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-[#A7DFFF]">
                  Student Chapter
                </span>
              </span>
            </Link>
            <p className="font-body text-sm text-[#A69AB5] leading-relaxed mt-4 max-w-xs">
              A student community at Vels Institute of Science, Technology and
              Advanced Studies, Chennai. Chartered May 2025.
            </p>
            <a
              href="https://www.instagram.com/vistas_acm/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 font-mono text-xs text-[#28B8FF] hover:text-[#7DD3FC] transition-colors link-underline"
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
                    className="font-body text-sm text-[#C8C5D5] hover:text-[#F8F7FF] transition-colors"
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
            <ul className="flex flex-col gap-3 text-sm font-body text-[#C8C5D5]">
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
                  className="text-[#8B35FF] hover:text-white transition-colors"
                >
                  nudayakumar.se@vistas.ac.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest">
            © {new Date().getFullYear()} VISTAS ACM · Build / Lead / Create / Connect
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/#membership"
              className="font-mono text-[10px] text-[#A69AB5] uppercase tracking-widest hover:text-[#8B35FF] transition-colors"
            >
              Join the chapter ↗
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
