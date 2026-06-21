import { Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  icon: string;
  tags: string[];
  githubUrl: string;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    title: "Aplikasi Manajemen Pajak Pribadi",
    description:
      "Aplikasi desktop berbasis Java yang digunakan untuk mengelola data pajak pribadi. Sistem ini mendukung perhitungan pajak otomatis, penyimpanan data menggunakan MySQL, pembuatan laporan, serta fitur keamanan data untuk membantu pengguna mengelola kewajiban pajaknya dengan lebih mudah.",
    icon: "💰",
    tags: ["Java", "MySQL"],
    githubUrl:
      "https://github.com/mfaizyudhi/apk-manajemen-pajak-pribadi.git",
    featured: true,
  },

  {
    title: "Website E-Commerce Catering",
    description:
      "Website pemesanan catering yang memungkinkan pengguna melihat menu, melakukan pemesanan, mengelola produk, dan memantau status pesanan. Dibangun menggunakan Laravel, JavaScript, CSS, dan MySQL dengan desain yang responsif dan mudah digunakan.",
    icon: "🍽️",
    tags: ["JavaScript", "Laravel", "MySQL", "CSS"],
    githubUrl: "https://github.com/mfaizyudhi/catering.git",
    featured: true,
  },

  {
    title: "KitchFlow",
    description:
      "Aplikasi mobile untuk membantu pengguna mengelola stok bahan makanan, resep masakan, dan perencanaan menu harian. Dikembangkan menggunakan Flutter dengan autentikasi Supabase serta integrasi MongoDB sebagai penyimpanan data.",
    icon: "📱",
    tags: ["Flutter", "Supabase", "MongoDB"],
    githubUrl: "https://github.com/mfaizyudhi/kitchflow.git",
    featured: true,
  },

  {
    title: "AI Deteksi Berita Palsu dan Hoaks",
    description:
      "Aplikasi berbasis Artificial Intelligence yang mampu menganalisis dan mengklasifikasikan berita apakah termasuk berita valid atau hoaks. Sistem memanfaatkan Python dan algoritma machine learning untuk membantu pengguna memverifikasi informasi secara lebih cepat.",
    icon: "🤖",
    tags: ["Python", "HTML", "CSS"],
    githubUrl: "https://github.com/mfaizyudhi/ai-hoax-news.git",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group bg-[#1E293B] border border-white/10 rounded-xl overflow-hidden hover:border-[#2563EB]/40 transition-all duration-300 hover:-translate-y-1">
      
      {/* Icon Project */}
      <div className="h-40 flex items-center justify-center bg-[#0F172A] border-b border-white/10 relative">
        <span className="text-6xl">{project.icon}</span>

        {project.featured && (
          <div className="absolute top-3 left-3">
            <span
              className="text-xs px-2.5 py-1 rounded-full bg-[#2563EB] text-white font-medium"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3
          className="text-[#F8FAFC] font-semibold mb-3"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1.05rem",
          }}
        >
          {project.title}
        </h3>

        <p
          className="text-[#94A3B8] text-sm leading-relaxed flex-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[#94A3B8]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Github */}
        <div className="mt-5 pt-4 border-t border-white/10">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#2563EB] hover:text-[#60A5FA] transition-colors font-medium"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <Github size={16} />
            Lihat Source Code
          </a>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="mb-16">
          <p
            className="text-sm tracking-widest uppercase text-[#2563EB] mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            03 — Projects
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
            Proyek Pilihan Saya
          </h2>

          <p
            className="text-[#94A3B8] mt-3 max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Beberapa proyek yang telah saya kerjakan selama proses belajar dan
            pengembangan kemampuan di bidang Web Development, Mobile Development,
            Database, serta Artificial Intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}