import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Code2, GraduationCap, Sparkles } from "lucide-react";
import me from "../../Images/me.png";

interface AboutSectionProps {
  started: boolean;
}

const typingText =
  "I build modern web applications using React, Laravel, and Python. Passionate about AI integration and system design.";

export default function AboutSection({ started }: AboutSectionProps) {
  const [displayText, setDisplayText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const aboutSectionRef = useRef<HTMLDivElement>(null);
  const isAboutInView = useInView(aboutSectionRef, {
    once: true,
    margin: "-100px",
  });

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

  return (
    <section
      id="about-section"
      className="relative z-10 min-h-screen flex items-center px-8 md:px-24 py-20 md:py-0"
    >
      {started && (
        <div className="w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-[1fr_1.2fr_1fr] gap-8 md:gap-6 items-center pointer-events-auto">
          {/* Left: Hologram Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative z-10 justify-self-center"
          >
            <div className="relative w-48 md:w-72">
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
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <div className="flex items-center justify-between px-4 py-2 border-b border-cyan-400/20 bg-cyan-950/30">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)] animate-pulse" />
                    <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-cyan-400/70">
                      holo_id
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-cyan-400/50">ACTIVE</span>
                </div>
                <div className="relative aspect-[3/4] flex items-center justify-center p-4">
                  <img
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
                    background: "linear-gradient(to top, rgba(34,211,238,0.4), transparent)",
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
            <div className="relative">
              {/* Vertical timeline line */}
              <div className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-50" />
                <motion.div
                  className="absolute inset-0 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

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
                    <p className="text-sm font-bold text-cyan-300 uppercase tracking-wider">2025 – Present</p>
                    <p className="text-base font-semibold text-white mt-2">CAM-ASEAN</p>
                    <p className="text-sm text-cyan-200/70 mt-1">Chinese Language</p>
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
                    <p className="text-sm font-bold text-purple-300 uppercase tracking-wider">2024 – Present</p>
                    <p className="text-base font-semibold text-white mt-2">Royal University of Phnom Penh</p>
                    <p className="text-sm text-purple-200/70 mt-1">Bachelor of IT Engineering</p>
                    <p className="text-xs text-purple-400/60 mt-1">On Going</p>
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
                    <p className="text-sm font-bold text-blue-300 uppercase tracking-wider">2020 – 2024</p>
                    <p className="text-base font-semibold text-white mt-2">Australian Centre for Education</p>
                    <p className="text-sm text-blue-200/70 mt-1">English Language</p>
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
                    <p className="text-sm font-bold text-emerald-300 uppercase tracking-wider">2022 – 2023</p>
                    <p className="text-base font-semibold text-white mt-2">SanthorMuk High School</p>
                    <p className="text-sm text-emerald-200/70 mt-1">BACII</p>
                    <p className="text-xs text-emerald-400/60 mt-1">Grade B</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: About card */}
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
                      <h1 className="text-2xl font-black text-white tracking-tighter">ABOUT ME</h1>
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
                        <span className="font-semibold">Full Stack Developer</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-300">
                        <GraduationCap className="w-5 h-5 text-purple-400" />
                        <span className="font-semibold text-sm tracking-wide">IT Engineering Student</span>
                      </div>
                    </div>
                    <div className="p-6 bg-white/5 border border-white/5 rounded-2xl min-h-[120px]">
                      <p className="text-gray-400 text-lg leading-relaxed font-mono">
                        {displayText}
                        <span className="inline-block w-2 h-5 bg-blue-500 ml-1 animate-pulse" />
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-4">
                      {["HTML", "CSS", "JavaScript", "PHP", "MySQL", "React", "Laravel", "Python"].map(
                        (tech) => (
                          <span
                            key={tech}
                            className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest"
                          >
                            {tech}
                          </span>
                        ),
                      )}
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
  );
}
