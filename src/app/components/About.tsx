import { GraduationCap, Target, User } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p
            className="text-sm tracking-widest uppercase text-[#2563EB] mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            01 — About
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
            Tentang Saya
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Personal */}
          <div className="bg-[#1E293B] border border-white/8 rounded-xl p-6 space-y-4 hover:border-[#2563EB]/30 transition-colors duration-300">
            <div className="w-10 h-10 rounded-lg bg-[#2563EB]/15 flex items-center justify-center">
              <User size={20} className="text-[#2563EB]" />
            </div>
            <h3
              className="text-[#F8FAFC] font-semibold"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.0625rem" }}
            >
              Who I Am
            </h3>
            <p
              className="text-[#94A3B8] leading-relaxed text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Saya adalah mahasiswa Teknik Informatika Universitas Harkat Negeri Tegal 
              yang berfokus pada pengembangan aplikasi web dan mobile. Saya memiliki minat pada Front-End Development, 
              UI/UX Design, serta teknologi modern untuk membangun pengalaman digital 
              yang cepat, responsif, dan menarik.
            </p>
          </div>

          {/* Education */}
          <div className="bg-[#1E293B] border border-white/8 rounded-xl p-6 space-y-4 hover:border-[#2563EB]/30 transition-colors duration-300">
            <div className="w-10 h-10 rounded-lg bg-[#2563EB]/15 flex items-center justify-center">
              <GraduationCap size={20} className="text-[#2563EB]" />
            </div>
            <h3
              className="text-[#F8FAFC] font-semibold"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.0625rem" }}
            >
              Education
            </h3>
            <div className="space-y-4">
              <div>
                <div
                  className="text-[#F8FAFC] text-sm font-medium"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Teknik Komputer dan Jaringan
                </div>
                <div
                  className="text-[#94A3B8] text-xs mt-1"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  SMK Bhakti Praja Adiwerna
                </div>
                <div
                  className="text-[#2563EB] text-xs mt-0.5"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  2020 — 2023
                </div>
              </div>
              <div>
                <div
                  className="text-[#F8FAFC] text-sm font-medium"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Teknik Informatika
                </div>
                <div
                  className="text-[#94A3B8] text-xs mt-1"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Universitas Harkat Negeri Tegal
                </div>
                <div
                  className="text-[#2563EB] text-xs mt-0.5"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  2023 — Present
                </div>
              </div>
            </div>
          </div>

          {/* Goals */}
          <div className="bg-[#1E293B] border border-white/8 rounded-xl p-6 space-y-4 hover:border-[#2563EB]/30 transition-colors duration-300">
            <div className="w-10 h-10 rounded-lg bg-[#2563EB]/15 flex items-center justify-center">
              <Target size={20} className="text-[#2563EB]" />
            </div>
            <h3
              className="text-[#F8FAFC] font-semibold"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.0625rem" }}
            >
              Career Goals
            </h3>
            <p
              className="text-[#94A3B8] leading-relaxed text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Saya bercita-cita menjadi Mobile dan Web Developer profesional yang mampu
              membangun aplikasi modern, responsif, dan bermanfaat bagi banyak orang. Saya
              terus mengembangkan kemampuan di bidang pengembangan perangkat lunak,
              mempelajari teknologi terbaru, dan berkontribusi pada proyek-proyek yang
              memberikan dampak positif.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
