import { Mail, Linkedin, Github, Instagram } from "lucide-react";

const SOCIALS = [
  { href: "mailto:alex.dev@email.com", Icon: Mail, label: "Email" },
  { href: "https://linkedin.com", Icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com", Icon: Github, label: "GitHub" },
  { href: "https://instagram.com", Icon: Instagram, label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p
          className="text-[#94A3B8] text-sm"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          © {new Date().getFullYear()} Alex. Built with React & Tailwind CSS.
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
