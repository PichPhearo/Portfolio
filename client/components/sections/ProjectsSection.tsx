import { motion } from "framer-motion";
import { Github, Globe, Sparkles } from "lucide-react";
import { projects, type Project } from "../data/projects";

interface ProjectsSectionProps {
  started: boolean;
  onProjectSelect: (project: Project) => void;
}

export default function ProjectsSection({
  started,
  onProjectSelect,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects-section"
      className="relative z-10 min-h-screen flex items-start justify-center px-8 md:px-24 py-24"
    >
      <div className="w-full max-w-6xl pointer-events-auto">
        {/* Header — fades up on scroll into view */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xs font-semibold tracking-[0.25em] text-blue-400 uppercase mb-2"
            >
              Featured Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-3"
            >
              PROJECTS IN THE NEBULA
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base text-gray-400 max-w-xl"
            >
              Each project is presented as a floating holographic screen. Tap a
              screen to zoom in and explore the full case study.
            </motion.p>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            /* Outer wrapper owns the scroll reveal so it doesn't fight
               the infinite float animation on the button below. */
            <motion.div
              key={project.id}
              className="h-full"
              initial={{ opacity: 0, y: 50, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              <motion.button
                onClick={() => {
                  if (!started) return;
                  onProjectSelect(project);
                }}
                className="relative group perspective-[2000px] focus:outline-none h-full w-full text-left"
                whileHover={
                  started
                    ? { rotateX: -8, rotateY: 8, translateY: -6, scale: 1.02 }
                    : undefined
                }
                animate={{ y: [0, -4, 0] }}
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
                    {/* Thumbnail */}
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
