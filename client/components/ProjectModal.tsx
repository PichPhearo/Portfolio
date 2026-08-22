import { motion, AnimatePresence } from "framer-motion";
import { Github, Globe } from "lucide-react";
import { type Project } from "./data/projects";

interface ProjectModalProps {
  selectedProject: Project | null;
  currentScreenshotIndex: number;
  setCurrentScreenshotIndex: (index: number | ((prev: number) => number)) => void;
  onClose: () => void;
}

export default function ProjectModal({
  selectedProject,
  currentScreenshotIndex,
  setCurrentScreenshotIndex,
  onClose,
}: ProjectModalProps) {
  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          key={selectedProject.id}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 backdrop-blur-xl pointer-events-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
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
                    onClick={() => window.open(selectedProject.githubUrl, "_blank")}
                    className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-200 border border-white/10 hover:bg-white/10 hover:border-cyan-300/60 transition-colors"
                  >
                    <Github className="h-4 w-4 text-cyan-300" />
                    Code
                  </button>
                  <button
                    onClick={() => window.open(selectedProject.liveUrl, "_blank")}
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
                    <div className="absolute inset-x-4 md:inset-x-8 inset-y-2 rounded-2xl bg-black/60 border border-white/10 shadow-[0_0_40px_rgba(15,23,42,0.8)] overflow-hidden flex flex-col">
                      <div className="flex-1 flex items-center justify-center p-1">
                        <img
                          src={selectedProject.screenshots[currentScreenshotIndex].image}
                          alt={selectedProject.screenshots[currentScreenshotIndex].title}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <div className="py-2 bg-black/40 border-t border-white/10">
                        <span className="text-xs md:text-sm font-mono text-cyan-100 text-center block">
                          {selectedProject.screenshots[currentScreenshotIndex].title}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-t border-white/10">
                    <button
                      onClick={() =>
                        setCurrentScreenshotIndex((prev) =>
                          prev === 0 ? selectedProject.screenshots.length - 1 : prev - 1,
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
                          prev === selectedProject.screenshots.length - 1 ? 0 : prev + 1,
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
                onClick={onClose}
                className="mt-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-400 hover:text-cyan-300"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
