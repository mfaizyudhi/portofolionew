import { useState } from "react";
import { Mail, Linkedin, Github, Instagram, Send, CheckCircle } from "lucide-react";

const LINKS = [
  {
    label: "Email",
    value: "mfaiz091004.dev@email.com",
    href: "mailto:mfaiz091004.dev@email.com",
    Icon: Mail,
    color: "text-red-400",
    bg: "bg-red-400/10",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/M Faiz Yudhi Firmansyah",
    href: "https://www.linkedin.com/in/m-faiz-yudhi-firmansyah-1a7179338",
    Icon: Linkedin,
    color: "text-sky-400",
    bg: "bg-sky-400/10",
  },
  {
    label: "GitHub",
    value: "github.com/M FaizYudhi",
    href: "https://github.com/mfaizyudhi",
    Icon: Github,
    color: "text-[#94A3B8]",
    bg: "bg-white/8",
  },
  {
    label: "Instagram",
    value: "@faiz.yf",
    href: "https://www.instagram.com/faiz.yf?igsh=Y3FtcGRiZXMxY2F6",
    Icon: Instagram,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p
            className="text-sm tracking-widest uppercase text-[#2563EB] mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            05 — Contact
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
            Let's work together
          </h2>
          <p
            className="text-[#94A3B8] mt-3 max-w-md"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}
          >
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact links */}
          <div className="space-y-4">
            {LINKS.map(({ label, value, href, Icon, color, bg }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#1E293B] border border-white/8 rounded-xl hover:border-[#2563EB]/30 transition-all duration-200 group"
              >
                <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={color} />
                </div>
                <div>
                  <div
                    className="text-xs text-[#94A3B8] mb-0.5"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {label}
                  </div>
                  <div
                    className="text-[#F8FAFC] text-sm group-hover:text-[#2563EB] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Contact form */}
          <div className="bg-[#1E293B] border border-white/8 rounded-xl p-6">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 gap-4">
                <CheckCircle size={40} className="text-emerald-400" />
                <h3
                  className="text-[#F8FAFC] font-semibold"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.125rem" }}
                >
                  Message sent!
                </h3>
                <p
                  className="text-[#94A3B8] text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                  className="text-sm text-[#2563EB] hover:underline mt-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    className="block text-sm text-[#94A3B8] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Name
                  </label>
                  {/* using <input> directly: no kit present */}
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-[#0F172A] border border-white/10 rounded-lg text-[#F8FAFC] text-sm placeholder:text-[#475569] focus:outline-none focus:border-[#2563EB]/60 transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm text-[#94A3B8] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-[#0F172A] border border-white/10 rounded-lg text-[#F8FAFC] text-sm placeholder:text-[#475569] focus:outline-none focus:border-[#2563EB]/60 transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm text-[#94A3B8] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Message
                  </label>
                  {/* using <textarea> directly: no kit present */}
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 bg-[#0F172A] border border-white/10 rounded-lg text-[#F8FAFC] text-sm placeholder:text-[#475569] focus:outline-none focus:border-[#2563EB]/60 transition-colors resize-none"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
