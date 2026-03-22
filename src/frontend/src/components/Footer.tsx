import { motion } from "motion/react";
import {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiX,
  SiYoutube,
} from "react-icons/si";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    Icon: SiInstagram,
    href: "https://instagram.com",
    label: "Instagram",
    color: "hover:text-pink-400",
  },
  {
    Icon: SiFacebook,
    href: "https://facebook.com",
    label: "Facebook",
    color: "hover:text-blue-400",
  },
  {
    Icon: SiX,
    href: "https://x.com",
    label: "X (Twitter)",
    color: "hover:text-white",
  },
  {
    Icon: SiLinkedin,
    href: "https://linkedin.com",
    label: "LinkedIn",
    color: "hover:text-blue-500",
  },
  {
    Icon: SiYoutube,
    href: "https://youtube.com",
    label: "YouTube",
    color: "hover:text-red-500",
  },
];

export default function Footer() {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.63 0.28 295 / 30%), transparent)",
        }}
      />
      <div
        className="absolute top-0 left-1/4 w-[400px] h-[200px] rounded-full opacity-10 blur-[80px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.63 0.28 295), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/uploads/1000036820-1.png"
                alt="ALL ON TRENDS Logo"
                className="h-10 w-auto object-contain"
              />
              <span className="text-lg font-bold gradient-text">
                ALL ON TRENDS
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Stay Ahead with Every Trend. We grow your brand with data-driven
              digital strategies that keep you ahead of the competition.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 glass rounded-lg flex items-center justify-center text-white/50 ${color} border border-white/10 hover:border-purple-500/30 transition-all hover:scale-110`}
                  data-ocid="footer.link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-5 text-sm tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-white/50 hover:text-white text-sm transition-colors hover:text-glow flex items-center gap-2 group"
                    data-ocid="footer.link"
                  >
                    <span className="w-4 h-px bg-purple-500/50 group-hover:w-6 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-5 text-sm tracking-wider uppercase">
              Get In Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:ALLONTRENDS@GMAIL.COM"
                  className="text-white/50 hover:text-purple-400 text-sm transition-colors"
                  data-ocid="footer.link"
                >
                  ✉️ ALLONTRENDS@GMAIL.COM
                </a>
              </li>
              <li>
                <a
                  href="tel:+918384062355"
                  className="text-white/50 hover:text-blue-400 text-sm transition-colors"
                  data-ocid="footer.link"
                >
                  📞 +91 8384062355
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918384062355"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-green-400 text-sm transition-colors"
                  data-ocid="footer.link"
                >
                  💬 WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} ALL ON TRENDS. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400/60 hover:text-purple-400 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
