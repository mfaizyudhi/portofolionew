import { ArrowRight, Mail } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center py-24">
          {/* Text */}
          <div className="space-y-8">
            <div className="space-y-4">
  <h1
    className="text-[#F8FAFC]"
    style={{
      fontFamily: "'Inter', sans-serif",
      fontSize: "clamp(2rem, 4vw, 3.5rem)",
      fontWeight: 800,
      letterSpacing: "-0.03em",
      lineHeight: 1,
    }}
  >
    M Faiz Yudhi
    <br />
    Firmansyah
  </h1>

  <h2
    className="text-[#2563EB]"
    style={{
      fontFamily: "'Inter', sans-serif",
      fontSize: "clamp(1.25rem, 2vw, 2rem)",
      fontWeight: 600,
    }}
  >
    Mobile & Web Developer
  </h2>
</div>

            <p
              className="text-[#94A3B8] leading-relaxed max-w-md"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.0625rem",
                fontWeight: 300,
              }}
            >
              Mahasiswa Teknik Informatika Universitas Harkat Negeri Tegal yang berfokus 
              pada pengembangan aplikasi web dan mobile, desain antarmuka modern, 
              serta pemanfaatan teknologi untuk menciptakan solusi digital yang inovatif dan bermanfaat.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors duration-200 group"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                View Projects
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            <a
              href="https://drive.google.com/file/d/1al3DgJPOogFvS0xZd996Dy1p5lZkiThF/view?usp=sharingAMU"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/12 text-[#F8FAFC] text-sm font-medium hover:border-white/24 hover:bg-white/5 transition-all duration-200"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Download CV
            </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4 border-t border-white/8">
              {[
                { value: "15+", label: "Project" },
                { value: "3+", label: "Tahun Belajar" },
                { value: "100%", label: "Komitmen" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-[#F8FAFC] font-semibold"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.5rem" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-[#94A3B8] text-xs mt-0.5"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              {/* Subtle glow ring */}
              <div className="absolute -inset-4 rounded-2xl bg-[#2563EB]/10 blur-2xl" />
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-white/10">
                <ImageWithFallback
                  src="/images/profile.jpg"
                  alt="M Faiz Yudhi Firmansyah — Mobile & Web Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 -left-4 bg-[#1E293B] border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span
                  className="text-sm text-[#F8FAFC]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
