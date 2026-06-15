import { Award, ExternalLink } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  category: string;
  url: string;
}

const CERTIFICATES: Certificate[] = [
  {
    title: "React - The Complete Guide 2024",
    issuer: "Udemy",
    date: "Mar 2024",
    credentialId: "UC-abc12345",
    category: "Frontend",
    url: "#",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "Jan 2024",
    credentialId: "FCC-js-001",
    category: "Language",
    url: "#",
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "Nov 2023",
    credentialId: "FCC-rwd-002",
    category: "Frontend",
    url: "#",
  },
  {
    title: "Next.js & React — The Complete Guide",
    issuer: "Udemy",
    date: "Jun 2024",
    credentialId: "UC-def67890",
    category: "Framework",
    url: "#",
  },
  {
    title: "Laravel 10 for Beginners",
    issuer: "Udemy",
    date: "Aug 2023",
    credentialId: "UC-ghi11223",
    category: "Backend",
    url: "#",
  },
  {
    title: "Git & GitHub — The Practical Guide",
    issuer: "Udemy",
    date: "Sep 2023",
    credentialId: "UC-jkl44556",
    category: "DevOps",
    url: "#",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Frontend: "text-sky-400 bg-sky-400/10",
  Language: "text-violet-400 bg-violet-400/10",
  Framework: "text-[#2563EB] bg-[#2563EB]/10",
  Backend: "text-orange-400 bg-orange-400/10",
  DevOps: "text-emerald-400 bg-emerald-400/10",
};

export function Certificates() {
  return (
    <section id="certificates" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p
            className="text-sm tracking-widest uppercase text-[#2563EB] mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            04 — Certificates
          </p>
          <h2
            className="text-[#F8FAFC]"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Certifications & credentials
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.credentialId}
              className="group bg-[#1E293B] border border-white/8 rounded-xl p-5 hover:border-[#2563EB]/30 transition-all duration-300 flex flex-col gap-4"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#2563EB]/15 flex items-center justify-center flex-shrink-0">
                  <Award size={18} className="text-[#2563EB]" />
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[cert.category] ?? "text-[#94A3B8] bg-white/8"}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {cert.category}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1">
                <h3
                  className="text-[#F8FAFC] font-semibold leading-snug"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem" }}
                >
                  {cert.title}
                </h3>
                <p
                  className="text-[#94A3B8] text-sm mt-1"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {cert.issuer}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-white/8">
                <div>
                  <div
                    className="text-xs text-[#2563EB]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {cert.date}
                  </div>
                  <div
                    className="text-xs text-[#475569] mt-0.5"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    ID: {cert.credentialId}
                  </div>
                </div>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-[#2563EB] transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <ExternalLink size={13} />
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
