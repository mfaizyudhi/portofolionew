import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    title: "Personal Tax Management Application",
    description:
      "A comprehensive web app for tracking, calculating, and managing personal tax filings. Supports multiple tax categories, automated calculations, and generates PDF reports.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=480&fit=crop&auto=format&q=80",
    tags: ["React", "Laravel", "Tailwind CSS", "MySQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "E-Commerce Catering Website",
    description:
      "A full-featured catering marketplace with product listings, cart management, order tracking, and online payment integration. Built for scalability and mobile-first experience.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=480&fit=crop&auto=format&q=80",
    tags: ["Next.js", "Tailwind CSS", "Laravel", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Scholarship Registration System",
    description:
      "An end-to-end scholarship application platform with role-based access for applicants, reviewers, and administrators. Includes document upload, status tracking, and email notifications.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=480&fit=crop&auto=format&q=80",
    tags: ["React", "Java", "Spring Boot", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "AI Career Advisor",
    description:
      "An intelligent career guidance tool powered by AI that analyzes user skills and interests to recommend career paths, courses, and job opportunities with a personalized roadmap.",
    image:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&h=480&fit=crop&auto=format&q=80",
    tags: ["React", "OpenAI API", "Node.js", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Fake News Detection Web App",
    description:
      "A machine-learning-powered web application that analyzes news articles and social media posts to identify misinformation. Features real-time analysis and confidence scoring.",
    image:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=480&fit=crop&auto=format&q=80",
    tags: ["React", "Python", "FastAPI", "scikit-learn"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group bg-[#1E293B] border border-white/8 rounded-xl overflow-hidden hover:border-[#2563EB]/30 transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-[#0F172A]">
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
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
          className="text-[#F8FAFC] font-semibold mb-2 leading-snug"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}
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
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-md bg-white/6 text-[#94A3B8] border border-white/8"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-5 pt-4 border-t border-white/8">
          <a
            href={project.liveUrl}
            className="inline-flex items-center gap-1.5 text-sm text-[#2563EB] hover:text-[#3B82F6] font-medium transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <ExternalLink size={14} />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <Github size={14} />
            GitHub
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
            Selected work
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
