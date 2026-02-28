import { motion, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import me from "../Images/me.png";
import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Terminal,
  Cpu,
  Download,
  Globe,
  Rocket,
  Code2,
  GraduationCap,
  Sparkles,
  ChevronDown,
  Send,
  User,
  AtSign,
  MessageSquare,
} from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface OverlayProps {
  started: boolean;
  onStart: () => void;
}

const typingText =
  "I build modern web applications using React, Laravel, and Python. Passionate about AI integration and system design.";

type Project = {
  id: string;
  name: string;
  techStack: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  thumbnail: string;
  screenshots: { image: string; title: string }[];
};

type HardSkill = {
  id: string;
  name: string;
  percentage: number;
  color: string;
  logoSlug: string;
  description: string;
};

type SoftSkill = {
  id: string;
  name: string;
  icon: string;
  description: string;
};

const projects: Project[] = [
  {
    id: "ecommerce-ai",
    name: "E‑Commerce Platform",
    techStack: "React • Laravel • MySQL • Stripe",
    description:
      "Full‑stack commerce experience with secure checkout and AI‑powered product recommendations.",
    githubUrl: "https://github.com/your-username/ecommerce-ai",
    liveUrl: "https://ecommerce-ai-demo.example.com",
    thumbnail: "/images/dashboard.png",
    screenshots: [
      { image: "/images/dashboard.png", title: "Dashboard view" },
      { image: "/images/product.svg", title: "Product details" },
      { image: "/images/checkout.svg", title: "Checkout flow" },
    ],
  },
  {
    id: "portfolio-3d",
    name: "Immersive 3D Portfolio",
    techStack: "React • Three.js • Framer Motion",
    description:
      "Interactive 3D environment that presents skills and projects as floating holographic panels.",
    githubUrl: "https://github.com/your-username/3d-portfolio",
    liveUrl: "https://3d-portfolio-demo.example.com",
    thumbnail: "/images/hero.svg",
    screenshots: [
      { image: "/images/hero.svg", title: "Hero scene" },
      { image: "/images/projects.svg", title: "Projects gallery" },
      { image: "/images/about.svg", title: "About section" },
    ],
  },
  {
    id: "analytics-dashboard",
    name: "Realtime Dashboards",
    techStack: "React • Node.js • PostgreSQL",
    description:
      "Realtime metrics dashboard with role‑based access control and exportable reports.",
    githubUrl: "https://github.com/your-username/realtime-analytics",
    liveUrl: "https://analytics-demo.example.com",
    thumbnail: "/images/overview.svg",
    screenshots: [
      { image: "/images/overview.svg", title: "Overview metrics" },
      { image: "/images/insights.svg", title: "User insights" },
      { image: "/images/reports.svg", title: "Reports" },
    ],
  },
];

const hardSkills: HardSkill[] = [
  {
    id: "react",
    name: "React",
    percentage: 90,
    color: "#22d3ee", // cyan
    logoSlug: "react",
    description:
      "SPA architecture, hooks, context, and 3D integration with React Three Fiber.",
  },
  {
    id: "html",
    name: "HTML",
    percentage: 95,
    color: "#f97316", // orange
    logoSlug: "html5",
    description:
      "Semantic HTML5, accessibility-first layouts, and SEO-friendly structure.",
  },
  {
    id: "css",
    name: "CSS",
    percentage: 90,
    color: "#0ea5e9", // blue
    logoSlug: "css",
    description:
      "Responsive design, TailwindCSS, animations, and complex layouts.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    percentage: 92,
    color: "#eab308", // yellow
    logoSlug: "javascript",
    description:
      "Modern ES features, async patterns, state management, and tooling.",
  },
  {
    id: "php",
    name: "PHP",
    percentage: 80,
    color: "#a855f7", // purple
    logoSlug: "php",
    description:
      "Backend logic, templating, and integration with MySQL and Laravel.",
  },
  {
    id: "laravel",
    name: "Laravel",
    percentage: 82,
    color: "#ef4444", // red
    logoSlug: "laravel",
    description: "REST APIs, authentication, MVC structure, and Eloquent ORM.",
  },
  {
    id: "python",
    name: "Python",
    percentage: 78,
    color: "#22c55e", // green-ish
    logoSlug: "python",
    description: "AI integration, scripting, and data processing pipelines.",
  },
];

const softSkills: SoftSkill[] = [
  {
    id: "communication",
    name: "Communication",
    icon: "🗣",
    description:
      "Clear written and verbal communication with teammates, stakeholders, and non-technical clients.",
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    icon: "🧠",
    description:
      "Breaking complex problems into small shippable pieces with a focus on real user impact.",
  },
  {
    id: "collaboration",
    name: "Collaboration",
    icon: "🤝",
    description:
      "Pair programming, code reviews, and async collaboration using Git and modern tooling.",
  },
  {
    id: "ownership",
    name: "Ownership",
    icon: "🚀",
    description:
      "Taking responsibility from idea to production, monitoring, and iterating on feedback.",
  },
];

function HardSkillCard({ skill, index }: { skill: HardSkill; index: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let frame: number;
    const duration = 1000;
    const start = performance.now();

    const animate = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplayValue(Math.round(skill.percentage * progress));
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [skill.percentage, isInView]);

  const logoColor = skill.color.replace("#", "");

  return (
    <motion.div
      ref={cardRef}
      className="relative overflow-hidden rounded-2xl bg-white/5 border border-cyan-400/40 p-5"
      whileHover={{
        scale: 1.02,
        translateY: -4,
      }}
      animate={{
        y: [0, -4, 0],
      }}
      transition={{
        repeat: Infinity,
        repeatType: "reverse",
        duration: 5 + index * 0.4,
        ease: "easeInOut",
      }}
    >
      <div className="pointer-events-none absolute -inset-12 opacity-40">
        <div className="absolute -inset-10 bg-[conic-gradient(from_180deg_at_50%_50%,rgba(34,211,238,0.18),transparent,rgba(129,140,248,0.25),transparent)] blur-3xl" />
      </div>

      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div className="relative h-12 w-12 rounded-full bg-slate-950/80 border border-cyan-400/70 shadow-[0_0_25px_rgba(34,211,238,0.8)] overflow-hidden flex items-center justify-center">
            <img
              src={`https://cdn.simpleicons.org/${skill.logoSlug}/${logoColor}`}
              alt={skill.name}
              className="h-7 w-7 object-contain"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-full bg-cyan-500/10 mix-blend-screen" />
          </div>
          <span className="text-sm font-mono text-cyan-200">
            {displayValue}%
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-base font-semibold text-white">{skill.name}</p>
          <p className="text-sm text-gray-300 leading-relaxed">
            {skill.description}
          </p>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-900/80 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${displayValue}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{
              background: `linear-gradient(90deg, ${skill.color}, #38bdf8)`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Overlay({ started, onStart }: OverlayProps) {
  const [displayText, setDisplayText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [skillType, setSkillType] = useState<"hard" | "soft">("hard");
  const aboutSectionRef = useRef<HTMLDivElement>(null);
  const isAboutInView = useInView(aboutSectionRef, {
    once: true,
    margin: "-100px",
  });
  const [activeSection, setActiveSection] = useState<
    "home" | "about" | "skills" | "projects" | "contact"
  >("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentScreenshotIndex, setCurrentScreenshotIndex] = useState(0);

  // Typing animation when About section comes into view
  useEffect(() => {
    if (!isAboutInView || isTypingComplete) return;

    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(typingText.slice(0, i));
      i++;
      if (i > typingText.length) {
        clearInterval(interval);
        setIsTypingComplete(true);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [isAboutInView, isTypingComplete]);

  // Always start the experience at the top of the Home section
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

  // Update active nav item based on which section is closest to viewport center
  useEffect(() => {
    if (!started) return;

    const sectionIds: {
      id: string;
      key: "home" | "about" | "skills" | "projects" | "contact";
    }[] = [
      { id: "home-section", key: "home" },
      { id: "about-section", key: "about" },
      { id: "skills-section", key: "skills" },
      { id: "projects-section", key: "projects" },
      { id: "contact-section", key: "contact" },
    ];

    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestKey: "home" | "about" | "skills" | "projects" | "contact" =
        "home";
      let closestDistance = Infinity;

      sectionIds.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestKey = section.key;
        }
      });

      setActiveSection(closestKey);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [started]);

  return (
    <div className="relative w-screen font-inter text-white pointer-events-none z-10">
      {/* <AnimatePresence>
        {!started && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md pointer-events-auto z-[100]"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="text-center"
            >
              <div className="relative mb-8 inline-block">
                <Cpu className="w-16 h-16 text-blue-500 mb-4 mx-auto animate-pulse" />
                <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-4">
                DEVELOPER{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                  EXPERIENCE
                </span>
              </h1>
              <p className="text-gray-400 max-w-md mx-auto mb-12 text-lg px-4">
                Immersive 3D portfolio showcasing full-stack capabilities and
                modern engineering.
              </p>
              <button
                onClick={onStart}
                className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:pr-12 active:scale-95"
              >
                <span className="relative z-10">ENTER THE EXPERIENCE</span>
                <Rocket className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all w-5 h-5" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence> */}

      {/* Persistent Navigation */}
      {started && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center pointer-events-auto z-50"
        >
          <div className="flex items-center gap-2 group">
            {/* <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 group-hover:border-blue-500/50 transition-colors">
              <Terminal className="w-6 h-6 text-blue-400" />
            </div> */}
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors mx-4">
              ZADO
            </span>
          </div>

          <nav className="hidden md:flex gap-8">
            <button
              onClick={() => {
                const el = document.getElementById("home-section");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={`text-sm font-semibold transition-colors tracking-widest uppercase ${activeSection === "home" ? "text-blue-400" : "text-gray-400 hover:text-white"}`}
            >
              Home
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("about-section");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.scrollTo({
                    top: window.innerHeight,
                    behavior: "smooth",
                  });
                }
              }}
              className={`text-sm font-semibold transition-colors tracking-widest uppercase ${activeSection === "about" ? "text-blue-400" : "text-gray-400 hover:text-white"}`}
            >
              About
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("skills-section");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.scrollTo({
                    top: window.innerHeight * 1.5,
                    behavior: "smooth",
                  });
                }
              }}
              className={`text-sm font-semibold transition-colors tracking-widest uppercase ${activeSection === "skills" ? "text-blue-400" : "text-gray-400 hover:text-white"}`}
            >
              Skills
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("projects-section");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.scrollTo({
                    top: window.innerHeight * 2,
                    behavior: "smooth",
                  });
                }
              }}
              className={`text-sm font-semibold transition-colors tracking-widest uppercase ${activeSection === "projects" ? "text-blue-400" : "text-gray-400 hover:text-white"}`}
            >
              Projects
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("contact-section");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: "smooth",
                  });
                }
              }}
              className={`text-sm font-semibold transition-colors tracking-widest uppercase ${activeSection === "contact" ? "text-blue-400" : "text-gray-400 hover:text-white"}`}
            >
              Contact
            </button>
          </nav>

          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all hover:border-blue-500/30 active:scale-90">
              <Github className="w-5 h-5 text-gray-300" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all hover:border-blue-500/30 active:scale-90">
              <Linkedin className="w-5 h-5 text-gray-300" />
            </button>
          </div>
        </motion.header>
      )}

      {/* SECTION 1: HOME LANDING */}
      <section
        id="home-section"
        className="h-screen relative flex flex-col justify-end p-8 md:p-16"
      >
        {started && (
          <>
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="max-w-xl pointer-events-auto mb-12"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-bold tracking-widest">
                  FULL STACK DEVELOPER
                </span>
                <div className="h-px w-12 bg-blue-500/50" />
              </div>

              <h2 className="text-5xl md:text-8xl font-black text-white leading-none mb-6 tracking-tighter">
                PICH
                <br />
                <span className="text-sky-400 drop-shadow-[0_0_25px_rgba(56,189,248,0.9)]">
                  PHEARO
                </span>
              </h2>

              <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-sm">
                Architecting digital worlds with React, Node.js, and immersive
                3D technologies.
              </p>

              <div className="flex flex-wrap gap-4 cursor-pointer">
                <div
                  onClick={() => window.open("/cv.pdf", "_blank")}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300"
                >
                  <Download className="w-4 h-4 text-blue-400" />
                  <span>Download CV</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
              <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">
                Scroll to explore
              </span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </motion.div>
          </>
        )}
      </section>

      {/* SECTION 2: ABOUT ME */}
      <section
        id="about-section"
        className="relative z-10 h-screen flex items-center px-8 md:px-24"
      >
        {started && (
          <div className="w-full max-w-[1400px] grid md:grid-cols-[1fr_1.2fr_1fr] gap-6 items-center pointer-events-auto">
            {/* Left: Hologram Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10 justify-self-center"
            >
              <div className="relative w-64 md:w-72">
                {/* Corner brackets */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-cyan-400 rounded-tl-sm" />
                <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-cyan-400 rounded-tr-sm" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-cyan-400 rounded-bl-sm" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-cyan-400 rounded-br-sm" />

                {/* Main panel */}
                <div className="relative rounded-2xl border border-cyan-400/30 bg-cyan-950/20 backdrop-blur-sm overflow-hidden shadow-[0_0_60px_rgba(34,211,238,0.15)]">
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(34,211,238,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.3) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <motion.div
                      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
                      animate={{ top: ["0%", "100%"] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between px-4 py-2 border-b border-cyan-400/20 bg-cyan-950/30">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)] animate-pulse" />
                      <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-cyan-400/70">
                        holo_id
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-cyan-400/50">
                      ACTIVE
                    </span>
                  </div>
                  <div className="relative aspect-[3/4] flex items-center justify-center p-4">
                    <img
                      // src="/portrait.png"
                      src={me}
                      alt="Portrait"
                      className="w-full h-full object-cover rounded-lg opacity-90"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 via-transparent to-cyan-500/5 pointer-events-none" />
                  </div>
                  <div className="flex items-center justify-center px-4 py-2 border-t border-cyan-400/20 bg-cyan-950/30">
                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-cyan-400/60">
                      Krang Pichphearo
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
                  <div
                    className="w-32 h-8 opacity-30"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(34,211,238,0.4), transparent)",
                      clipPath: "polygon(30% 100%, 70% 100%, 100% 0%, 0% 0%)",
                    }}
                  />
                  <div className="w-16 h-3 rounded-full bg-cyan-400/20 border border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                    <div className="w-8 h-1.5 mx-auto mt-0.5 rounded-full bg-cyan-400/50 shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Middle: Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 justify-self-center"
            >
              {/* Timeline container */}
              <div className="relative">
                {/* Vertical timeline line with glow */}
                <div className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-50" />
                  <motion.div
                    className="absolute inset-0 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                {/* Timeline items - BIGGER */}
                <div className="space-y-8">
                  {/* 2025 - Present */}
                  <div className="relative flex items-center justify-end pl-12">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ margin: "-50px" }}
                      transition={{ duration: 0.5 }}
                      className="relative p-5 rounded-xl bg-cyan-950/30 border border-cyan-400/20 backdrop-blur-sm shadow-[0_0_20px_rgba(34,211,238,0.1)] max-w-[240px]"
                    >
                      <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                      <p className="text-sm font-bold text-cyan-300 uppercase tracking-wider">
                        2025 – Present
                      </p>
                      <p className="text-base font-semibold text-white mt-2">
                        CAM-ASEAN
                      </p>
                      <p className="text-sm text-cyan-200/70 mt-1">
                        Chinese Language
                      </p>
                      <p className="text-xs text-cyan-400/60 mt-1">On Going</p>
                    </motion.div>
                  </div>

                  {/* 2024 - Present */}
                  <div className="relative flex items-center justify-start pr-12">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ margin: "-50px" }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="relative p-5 rounded-xl bg-purple-950/30 border border-purple-400/20 backdrop-blur-sm shadow-[0_0_20px_rgba(168,85,247,0.1)] max-w-[240px]"
                    >
                      <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                      <p className="text-sm font-bold text-purple-300 uppercase tracking-wider">
                        2024 – Present
                      </p>
                      <p className="text-base font-semibold text-white mt-2">
                        Royal University of Phnom Penh
                      </p>
                      <p className="text-sm text-purple-200/70 mt-1">
                        Bachelor of IT Engineering
                      </p>
                      <p className="text-xs text-purple-400/60 mt-1">
                        On Going
                      </p>
                    </motion.div>
                  </div>

                  {/* 2020 - 2024 */}
                  <div className="relative flex items-center justify-end pl-12">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ margin: "-50px" }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="relative p-5 rounded-xl bg-blue-950/30 border border-blue-400/20 backdrop-blur-sm shadow-[0_0_20px_rgba(59,130,246,0.1)] max-w-[240px]"
                    >
                      <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                      <p className="text-sm font-bold text-blue-300 uppercase tracking-wider">
                        2020 – 2024
                      </p>
                      <p className="text-base font-semibold text-white mt-2">
                        Australian Centre for Education
                      </p>
                      <p className="text-sm text-blue-200/70 mt-1">
                        English Language
                      </p>
                      <p className="text-xs text-blue-400/60 mt-1">Graduate</p>
                    </motion.div>
                  </div>

                  {/* 2022 - 2023 */}
                  <div className="relative flex items-center justify-start pr-12">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ margin: "-50px" }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="relative p-5 rounded-xl bg-emerald-950/30 border border-emerald-400/20 backdrop-blur-sm shadow-[0_0_20px_rgba(16,185,129,0.1)] max-w-[240px]"
                    >
                      <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                      <p className="text-sm font-bold text-emerald-300 uppercase tracking-wider">
                        2022 – 2023
                      </p>
                      <p className="text-base font-semibold text-white mt-2">
                        SanthorMuk High School
                      </p>
                      <p className="text-sm text-emerald-200/70 mt-1">BACII</p>
                      <p className="text-xs text-emerald-400/60 mt-1">
                        Grade B
                      </p>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Content */}
            <motion.div
              ref={aboutSectionRef}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-3xl"
            >
              <div className="relative p-1 rounded-3xl bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-blue-500/20">
                <div className="relative p-4 md:p-6 rounded-[22px] bg-black/60 backdrop-blur-xl border border-white/10 overflow-hidden">
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 blur-[80px] rounded-full" />
                  <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/10 blur-[80px] rounded-full" />
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center border border-blue-500/20">
                        <Sparkles className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h1 className="text-2xl font-black text-white tracking-tighter">
                          ABOUT ME
                        </h1>
                        <div className="h-1 w-10 bg-blue-500 rounded-full" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-1 tracking-tighter">
                          👋 Hi, I'm <br />
                          <span className="text-sky-400 drop-shadow-[0_0_25px_rgba(56,189,248,0.9)]">
                            Krang Pichphearo
                          </span>
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 text-gray-300">
                          <Code2 className="w-5 h-5 text-blue-400" />
                          <span className="font-semibold">
                            Full Stack Developer
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-300">
                          <GraduationCap className="w-5 h-5 text-purple-400" />
                          <span className="font-semibold text-sm tracking-wide">
                            IT Engineering Student
                          </span>
                        </div>
                      </div>
                      <div className="p-6 bg-white/5 border border-white/5 rounded-2xl min-h-[120px]">
                        <p className="text-gray-400 text-lg leading-relaxed font-mono">
                          {displayText}
                          <span className="inline-block w-2 h-5 bg-blue-500 ml-1 animate-pulse" />
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3 pt-4">
                        {[
                          "React",
                          "Laravel",
                          "Python",
                          "Three.js",
                          "AI Integration",
                        ].map((tech) => (
                          <span
                            key={tech}
                            className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500 to-purple-500 blur-xl opacity-20" />
              </div>
            </motion.div>
          </div>
        )}
      </section>

      {/* SECTION 3: SKILLS */}
      <section
        id="skills-section"
        className="relative z-10 min-h-screen flex items-start justify-center px-8 md:px-24 py-24"
      >
        <div className="w-full max-w-5xl pointer-events-auto">
          <div className="max-w-4xl mx-auto">
            <div className="relative z-10 mb-10 text-center space-y-4">
              <p className="text-xs font-semibold tracking-[0.35em] text-blue-400 uppercase">
                Skills Orbit
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
                MY SKILLS
              </h2>
              <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto">
                Technical stacks represented as glowing planets with animated
                proficiency, and the soft skills that make projects actually
                ship.
              </p>
            </div>

            {/* Toggle Switch */}
            <div className="flex justify-center mb-8">
              <ToggleGroup
                type="single"
                value={skillType}
                onValueChange={(value) => {
                  if (value) setSkillType(value as "hard" | "soft");
                }}
                className="bg-white/5 border border-white/10 rounded-full p-1"
              >
                <ToggleGroupItem
                  value="hard"
                  className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                    skillType === "hard"
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Hard Skills
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="soft"
                  className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                    skillType === "soft"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-400/50"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Soft Skills
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            {/* Skills Grid */}
            <AnimatePresence mode="wait">
              {skillType === "hard" ? (
                <motion.div
                  key="hard-skills"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {hardSkills.map((skill, index) => (
                    <HardSkillCard key={skill.id} skill={skill} index={index} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="soft-skills"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {softSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="relative overflow-hidden rounded-2xl bg-white/5 border border-purple-500/40 p-5"
                    >
                      <div className="pointer-events-none absolute -inset-10 opacity-40">
                        <div className="absolute -inset-8 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.25),transparent)] blur-2xl" />
                      </div>

                      <div className="relative space-y-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/20 border border-purple-400/60 text-xl">
                          <span>{skill.icon}</span>
                        </div>
                        <div className="space-y-2">
                          <p className="text-lg font-semibold text-white">
                            {skill.name}
                          </p>
                          <p className="text-sm text-gray-300 leading-relaxed">
                            {skill.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 4: PROJECTS */}
      <section
        id="projects-section"
        className="relative z-10 min-h-screen flex items-start justify-center px-8 md:px-24 py-24"
      >
        <div className="w-full max-w-6xl pointer-events-auto">
          <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-blue-400 uppercase mb-2">
                Featured Work
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-3">
                PROJECTS IN THE NEBULA
              </h2>
              <p className="text-sm md:text-base text-gray-400 max-w-xl">
                Each project is presented as a floating holographic screen. Tap
                a screen to zoom in and explore the full case study.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project, index) => (
              <motion.button
                key={project.id}
                onClick={() => {
                  if (!started) return;
                  setSelectedProject(project);
                  setCurrentScreenshotIndex(0);
                }}
                className="relative group perspective-[2000px] focus:outline-none"
                whileHover={
                  started
                    ? {
                        rotateX: -8,
                        rotateY: 8,
                        translateY: -6,
                        scale: 1.02,
                      }
                    : undefined
                }
                animate={{
                  y: [0, -4, 0],
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 4 + index * 0.4,
                  ease: "easeInOut",
                }}
              >
                <div className="relative h-full rounded-3xl bg-white/5 border border-cyan-400/40 shadow-[0_0_40px_rgba(34,211,238,0.25)] overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute -inset-12 bg-[conic-gradient(from_120deg_at_50%_50%,rgba(34,211,238,0.15),transparent,rgba(129,140,248,0.2),transparent)] blur-3xl" />
                  </div>

                  <div className="relative p-5 md:p-6 flex flex-col h-full">
                    {/* Thumbnail Image */}
                    <div className="mb-4 rounded-xl overflow-hidden border border-cyan-400/20">
                      <img
                        src={project.thumbnail}
                        alt={project.name}
                        className="w-full h-32 object-cover"
                      />
                    </div>

                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight">
                        {project.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                        <Sparkles className="h-3 w-3 text-cyan-300" />
                        Live
                      </span>
                    </div>

                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-300">
                      {project.techStack}
                    </p>

                    <p className="mb-4 text-sm text-gray-300 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                        <span className="flex items-center gap-1">
                          <Github className="h-3 w-3" /> Code
                        </span>
                        <span className="flex items-center gap-1">
                          <Globe className="h-3 w-3" /> Demo
                        </span>
                      </div>

                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 group-hover:text-cyan-300 transition-colors">
                        View Details
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CONTACT — Futuristic Control Panel */}
      <section
        id="contact-section"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8 md:px-24 py-24"
      >
        {started && (
          <>
            {/* Heading - OUTSIDE the box */}
            <div className="relative z-10 text-center space-y-3 mb-12">
              <p className="text-xs font-semibold tracking-[0.35em] text-cyan-400 uppercase">
                Get In Touch
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
                CONTACT ME
              </h2>
              <p className="text-sm text-gray-400 max-w-md mx-auto">
                Have a project in mind or just want to say hi? Drop me a
                message!
              </p>
            </div>

            {/* Form - INSIDE the box */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-3xl pointer-events-auto"
            >
              {/* Outer neon border wrapper */}
              <div className="relative p-[2px] rounded-3xl bg-gradient-to-br from-cyan-500/40 via-blue-500/30 to-purple-500/40 shadow-[0_0_80px_rgba(34,211,238,0.15)]">
                <div className="relative rounded-[22px] bg-black/70 backdrop-blur-2xl border border-white/5 overflow-hidden">
                  {/* Decorative glow blobs */}
                  <div className="absolute -top-32 -left-32 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
                  <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

                  <div className="relative p-8 md:p-12 space-y-8">
                    {/* Contact Form */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        // placeholder — wire up to your backend / email service
                        alert("Transmission sent! 🚀");
                      }}
                      className="relative z-10 space-y-5"
                    >
                      {/* Name */}
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-400/60 group-focus-within:text-cyan-300 transition-colors" />
                        <input
                          type="text"
                          placeholder="Your Name"
                          required
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-cyan-400/20 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400/60 focus:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all"
                        />
                      </div>

                      {/* Email */}
                      <div className="relative group">
                        <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-400/60 group-focus-within:text-cyan-300 transition-colors" />
                        <input
                          type="email"
                          placeholder="Your Email"
                          required
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-cyan-400/20 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400/60 focus:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all"
                        />
                      </div>

                      {/* Message */}
                      <div className="relative group">
                        <MessageSquare className="absolute left-4 top-4 h-4 w-4 text-cyan-400/60 group-focus-within:text-cyan-300 transition-colors" />
                        <textarea
                          placeholder="Your Message"
                          rows={5}
                          required
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-cyan-400/20 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400/60 focus:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all resize-none"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="group relative w-full py-4 rounded-xl font-bold text-sm uppercase tracking-[0.2em] text-white overflow-hidden transition-all active:scale-[0.98]"
                      >
                        {/* Glow background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/80 via-blue-500/80 to-purple-500/80 opacity-90 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 opacity-0 group-hover:opacity-30 blur-xl transition-opacity" />
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <Send className="h-4 w-4" />
                          Send Transmission
                        </span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Footer - OUTSIDE the box */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-12 text-center space-y-6"
            >
              {/* Divider */}
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
                <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.3em] text-gray-500">
                  or connect via
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
              </div>

              {/* Social Links */}
              <div className="relative z-10 flex items-center justify-center gap-4">
                <a
                  href="https://github.com/your-username"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] transition-all"
                >
                  <Github className="h-5 w-5 text-gray-400 group-hover:text-cyan-300 transition-colors" />
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-white transition-colors">
                    GitHub
                  </span>
                </a>
                <a
                  href="https://linkedin.com/in/your-username"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-blue-400/40 hover:shadow-[0_0_20px_rgba(96,165,250,0.1)] transition-all"
                >
                  <Linkedin className="h-5 w-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-white transition-colors">
                    LinkedIn
                  </span>
                </a>
                <a
                  href="mailto:your@email.com"
                  className="group flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-400/40 hover:shadow-[0_0_20px_rgba(192,132,252,0.1)] transition-all"
                >
                  <Mail className="h-5 w-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-white transition-colors">
                    Email
                  </span>
                </a>
              </div>

              {/* Copyright */}
              <p className="text-[10px] text-gray-600 tracking-wider">
                © 2025 Pich Phearo. Built with React & Three.js
              </p>
            </motion.div>
          </>
        )}
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key={selectedProject.id}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 backdrop-blur-xl pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="relative w-full max-w-3xl rounded-3xl bg-black/70 border border-cyan-400/40 shadow-[0_0_60px_rgba(34,211,238,0.4)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute -inset-24 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),transparent),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.2),transparent)] opacity-70 pointer-events-none" />

              <div className="relative p-6 md:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300 mb-1">
                      Project
                    </p>
                    <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                      {selectedProject.name}
                    </h3>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-200">
                      {selectedProject.techStack}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        window.open(selectedProject.githubUrl, "_blank")
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-200 border border-white/10 hover:bg-white/10 hover:border-cyan-300/60 transition-colors"
                    >
                      <Github className="h-4 w-4 text-cyan-300" />
                      Code
                    </button>
                    <button
                      onClick={() =>
                        window.open(selectedProject.liveUrl, "_blank")
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100 border border-cyan-400/60 hover:bg-cyan-500/30 transition-colors"
                    >
                      <Globe className="h-4 w-4" />
                      Live Demo
                    </button>
                  </div>
                </div>

                <p className="text-sm md:text-base text-gray-200 max-w-2xl">
                  {selectedProject.description}
                </p>

                <div className="mt-2">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-400">
                    Screens
                  </p>
                  <div className="relative rounded-2xl bg-gradient-to-br from-cyan-500/15 via-slate-900 to-indigo-500/20 border border-cyan-400/40 overflow-hidden">
                    <div className="relative h-52 md:h-64 flex flex-col items-center justify-center">
                      <div className="absolute inset-x-8 inset-y-6 rounded-2xl bg-black/60 border border-white/10 shadow-[0_0_40px_rgba(15,23,42,0.8)] overflow-hidden flex flex-col">
                        <div className="flex-1 flex items-center justify-center p-2">
                          <img
                            src={
                              selectedProject.screenshots[
                                currentScreenshotIndex
                              ].image
                            }
                            alt={
                              selectedProject.screenshots[
                                currentScreenshotIndex
                              ].title
                            }
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <div className="py-2 bg-black/40 border-t border-white/10">
                          <span className="text-xs md:text-sm font-mono text-cyan-100 text-center block">
                            {
                              selectedProject.screenshots[
                                currentScreenshotIndex
                              ].title
                            }
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-t border-white/10">
                      <button
                        onClick={() =>
                          setCurrentScreenshotIndex((prev) =>
                            prev === 0
                              ? selectedProject.screenshots.length - 1
                              : prev - 1,
                          )
                        }
                        className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-300 hover:text-cyan-300"
                      >
                        Prev
                      </button>
                      <div className="flex gap-2">
                        {selectedProject.screenshots.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentScreenshotIndex(i)}
                            className={`h-1.5 w-4 rounded-full transition-colors ${
                              i === currentScreenshotIndex
                                ? "bg-cyan-400"
                                : "bg-cyan-500/30 hover:bg-cyan-400/60"
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={() =>
                          setCurrentScreenshotIndex((prev) =>
                            prev === selectedProject.screenshots.length - 1
                              ? 0
                              : prev + 1,
                          )
                        }
                        className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-300 hover:text-cyan-300"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="mt-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-400 hover:text-cyan-300"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Scanlines Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[60] mix-blend-overlay">
        <div className="w-full h-full bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      </div>
    </div>
  );
}
