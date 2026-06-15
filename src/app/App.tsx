import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Certificates } from "./components/Certificates";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    /* MARKER-MAKE-KIT-INVOKED */
    <div
      className="min-h-screen bg-[#0F172A] text-[#F8FAFC]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Navbar />
      <main>
        <Hero />
        {/* Section divider */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="border-t border-white/8" />
        </div>
        <About />
        <div className="max-w-6xl mx-auto px-6">
          <div className="border-t border-white/8" />
        </div>
        <Skills />
        <div className="max-w-6xl mx-auto px-6">
          <div className="border-t border-white/8" />
        </div>
        <Projects />
        <div className="max-w-6xl mx-auto px-6">
          <div className="border-t border-white/8" />
        </div>
        <Certificates />
        <div className="max-w-6xl mx-auto px-6">
          <div className="border-t border-white/8" />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
