import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";

type ActiveSection = "home" | "about" | "skills" | "projects" | "contact";

interface NavbarProps {
  activeSection: ActiveSection;
}

const navItems: { label: string; key: ActiveSection }[] = [
  { label: "Home", key: "home" },
  { label: "About", key: "about" },
  { label: "Skills", key: "skills" },
  { label: "Projects", key: "projects" },
  { label: "Contact", key: "contact" },
];

function scrollTo(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center pointer-events-auto z-50"
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("home-section")}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors mx-4">
            ZADO
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8">
          {navItems.map(({ label, key }) => (
            <button
              key={key}
              onClick={() => scrollTo(`${key}-section`)}
              className={`text-sm font-semibold transition-colors tracking-widest uppercase ${
                activeSection === key
                  ? "text-blue-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Right icons */}
        <div className="flex gap-4">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all active:scale-90"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-gray-300" />
            ) : (
              <Menu className="w-5 h-5 text-gray-300" />
            )}
          </button>
          <a
            href="https://github.com/PichPhearo"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all hover:border-blue-500/30 active:scale-90"
          >
            <Github className="w-5 h-5 text-gray-300" />
          </a>
          <a
            href="https://www.linkedin.com/in/pich-phearo"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all hover:border-blue-500/30 active:scale-90"
          >
            <Linkedin className="w-5 h-5 text-gray-300" />
          </a>
        </div>
      </motion.header>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-24 left-4 right-4 md:hidden bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 pointer-events-auto z-50"
          >
            <nav className="flex flex-col gap-4">
              {navItems.map(({ label, key }) => (
                <button
                  key={key}
                  onClick={() => {
                    scrollTo(`${key}-section`);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-sm font-semibold tracking-widest uppercase text-left py-2 border-b border-white/5 transition-colors ${
                    activeSection === key ? "text-blue-400" : "text-gray-400"
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
