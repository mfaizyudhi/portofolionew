const SKILLS = [
  {
    name: "HTML",
    icon: "🌐",
    category: "Frontend",
    description: "Semantic and accessible web structure",
  },
  {
    name: "CSS",
    icon: "🎨",
    category: "Frontend",
    description: "Responsive layouts and modern styling",
  },
  {
    name: "JavaScript",
    icon: "⚡",
    category: "Frontend",
    description: "Interactive and dynamic web applications",
  },
  {
    name: "React",
    icon: "⚛️",
    category: "Frontend",
    description: "Component-based user interfaces",
  },
  {
    name: "Tailwind CSS",
    icon: "💨",
    category: "Frontend",
    description: "Utility-first CSS framework",
  },
  {
    name: "Laravel",
    icon: "🔴",
    category: "Backend",
    description: "PHP framework for web applications",
  },
  {
    name: "Java",
    icon: "☕",
    category: "Programming",
    description: "Object-oriented programming and desktop applications",
  },
  {
    name: "Git & GitHub",
    icon: "🌿",
    category: "Tools",
    description: "Version control and team collaboration",
  },
  {
    name: "Python",
    icon: "🐍",
    category: "Programming",
    description: "Automation, AI, and data processing",
  },
  {
  name: "Flutter",
  icon: "📱",
  category: "Mobile",
  description: "Cross-platform mobile application development",
},
  {
    name: "Figma",
    icon: "🎨",
    category: "Design",
    description: "UI/UX design and interactive prototyping",
  },
  {
    name: "MySQL",
    icon: "🗄️",
    category: "Database",
    description: "Relational database management system",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Frontend: "text-sky-400 bg-sky-400/10",
  Backend: "text-orange-400 bg-orange-400/10",
  Programming: "text-violet-400 bg-violet-400/10",
  Mobile: "text-cyan-400 bg-cyan-400/10",
  Design: "text-pink-400 bg-pink-400/10",
  Database: "text-yellow-400 bg-yellow-400/10",
  Tools: "text-emerald-400 bg-emerald-400/10",
};

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p
            className="text-sm tracking-widest uppercase text-[#2563EB] mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            02 — Skills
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
            Technical Skills
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="bg-[#1E293B] border border-white/8 rounded-xl p-5 group hover:border-[#2563EB]/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>

                  <div>
                    <div
                      className="text-[#F8FAFC] font-semibold"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.9375rem",
                      }}
                    >
                      {skill.name}
                    </div>

                    <div
                      className="text-[#94A3B8] text-xs mt-0.5"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {skill.description}
                    </div>
                  </div>
                </div>

                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    CATEGORY_COLORS[skill.category] ?? ""
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {skill.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}