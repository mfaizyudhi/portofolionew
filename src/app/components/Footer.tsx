import { Mail, Linkedin, Github, Instagram } from "lucide-react";

const SOCIALS = [
  { href: "mfaiz091004.dev@email.com", Icon: Mail, label: "Email" },
  { href: "https://www.linkedin.com/in/m-faiz-yudhi-firmansyah-1a7179338", Icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com/mfaizyudhi", Icon: Github, label: "GitHub" },
  { href: "https://www.instagram.com/faiz.yf?igsh=Y3FtcGRiZXMxY2F6", Icon: Instagram, label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p
          className="text-[#94A3B8] text-sm"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          © {new Date().getFullYear()} M Faiz Yudhi Firmansyah. 
        </p>
        <div className="flex items-center gap-4">
          {SOCIALS.map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
