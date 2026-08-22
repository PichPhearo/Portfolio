import { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";
import ProjectModal from "./ProjectModal";
import HomeSection from "./sections/HomeSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import ContactSection from "./sections/ContactSection";
import { type Project } from "./data/projects";

interface OverlayProps {
  started: boolean;
  onStart: () => void;
}

type ActiveSection = "home" | "about" | "skills" | "projects" | "contact";

export default function Overlay({ started, onStart }: OverlayProps) {
  const [activeSection, setActiveSection] = useState<ActiveSection>("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentScreenshotIndex, setCurrentScreenshotIndex] = useState(0);

  // Scroll to top when experience starts
  useEffect(() => {
    if (!started) return;
    const homeEl = document.getElementById("home-section");
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    setActiveSection("home");
  }, [started]);

  // Track which section is closest to viewport center
  useEffect(() => {
    if (!started) return;

    const sectionIds: { id: string; key: ActiveSection }[] = [
      { id: "home-section", key: "home" },
      { id: "about-section", key: "about" },
      { id: "skills-section", key: "skills" },
      { id: "projects-section", key: "projects" },
      { id: "contact-section", key: "contact" },
    ];

    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestKey: ActiveSection = "home";
      let closestDistance = Infinity;

      sectionIds.forEach(({ id, key }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestKey = key;
        }
      });

      setActiveSection(closestKey);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [started]);

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setCurrentScreenshotIndex(0);
  };

  return (
    <div className="relative w-screen font-inter text-white pointer-events-none z-10">
      {/* Persistent navigation */}
      {started && <Navbar activeSection={activeSection} />}

      {/* Sections */}
      <HomeSection started={started} />
      <AboutSection started={started} />
      <SkillsSection />
      <ProjectsSection started={started} onProjectSelect={handleProjectSelect} />
      <ContactSection started={started} />

      {/* Project detail modal */}
      <ProjectModal
        selectedProject={selectedProject}
        currentScreenshotIndex={currentScreenshotIndex}
        setCurrentScreenshotIndex={setCurrentScreenshotIndex}
        onClose={() => setSelectedProject(null)}
      />

      {/* Global scanlines effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[60] mix-blend-overlay">
        <div className="w-full h-full bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      </div>
    </div>
  );
}
