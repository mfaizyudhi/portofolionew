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
    title: "Big Data & Data Mining",
    issuer: "Workshop / Pelatihan",
    date: "2024",
    credentialId: "CERT-001",
    category: "Data",
    url: "https://drive.google.com/file/d/1BJhMIz8B3E_YCi1709MxagIbpTBW5y-H/view?usp=sharing",
  },
  {
    title: "Computer Network",
    issuer: "Workshop / Pelatihan",
    date: "2025",
    credentialId: "CERT-002",
    category: "Network",
    url: "https://drive.google.com/file/d/1-4Y24KicSsVL8hkEr7rA58TQou-58PlV/view?usp=sharing",
  },
  {
    title: "AI Basic: Overview of Artificial Intelligence",
    issuer: "Workshop / Pelatihan",
    date: "2025",
    credentialId: "CERT-003",
    category: "AI",
    url: "https://drive.google.com/file/d/1SQKfawC56EHKUE1bsZF63j0HL19qlSKZ/view?usp=sharing",
  },
  {
    title: "Cloud Advance",
    issuer: "Workshop / Pelatihan",
    date: "2025",
    credentialId: "CERT-004",
    category: "Cloud",
    url: "https://drive.google.com/file/d/1MNaPvE1_B-YALbWeXxKmGiLtuQj8QTh_/view?usp=sharing",
  },
  {
    title: "IT Workshop Mobile Development",
    issuer: "Workshop / Pelatihan",
    date: "2026",
    credentialId: "CERT-005",
    category: "Mobile",
    url: "https://drive.google.com/file/d/1frRX4bnFDfsJYI4hX7dll1NhQakrVfOU/view?usp=sharing",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Data: "text-cyan-400 bg-cyan-400/10",
  Network: "text-emerald-400 bg-emerald-400/10",
  AI: "text-violet-400 bg-violet-400/10",
  Cloud: "text-sky-400 bg-sky-400/10",
  Mobile: "text-orange-400 bg-orange-400/10",
};

export function Certificates() {
  return (
    <section id="certificates" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p
            className="text-sm tracking-widest uppercase text-[#2563EB] mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            04 — Certifications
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
            Sertifikat & Pelatihan
          </h2>

          <p
            className="text-[#94A3B8] mt-3 max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Kumpulan sertifikat pelatihan dan workshop yang saya ikuti untuk
            meningkatkan kemampuan di bidang teknologi informasi, pengembangan
            perangkat lunak, kecerdasan buatan, cloud computing, dan mobile
            development.
          </p>
        </div>

        {/* Certificate Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.credentialId}
              className="group bg-[#1E293B] border border-white/10 rounded-xl p-5 hover:border-[#2563EB]/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Top */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#2563EB]/15 flex items-center justify-center">
                  <Award size={18} className="text-[#2563EB]" />
                </div>

                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    CATEGORY_COLORS[cert.category]
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {cert.category}
                </span>
              </div>

              {/* Content */}
              <div className="mb-4">
                <h3
                  className="text-[#F8FAFC] font-semibold leading-snug"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1rem",
                  }}
                >
                  {cert.title}
                </h3>

                <p
                  className="text-[#94A3B8] text-sm mt-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {cert.issuer}
                </p>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <div
                      className="text-xs text-[#2563EB]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {cert.date}
                    </div>

                    <div
                      className="text-xs text-[#64748B] mt-1"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {cert.credentialId}
                    </div>
                  </div>

                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] hover:text-[#2563EB] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <ExternalLink size={14} />
                    Lihat Sertifikat
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}