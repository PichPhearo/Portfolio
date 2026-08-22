import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import HardSkillCard from "../HardSkillCard";
import { hardSkills, softSkills } from "../data/skills";

export default function SkillsSection() {
  const [skillType, setSkillType] = useState<"hard" | "soft">("hard");

  return (
    <section
      id="skills-section"
      className="relative z-10 min-h-screen flex items-start justify-center px-8 md:px-24 py-24"
    >
      <div className="w-full max-w-5xl pointer-events-auto">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="relative z-10 mb-10 text-center space-y-4">
            <p className="text-xs font-semibold tracking-[0.35em] text-blue-400 uppercase">
              Skills Orbit
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
              MY SKILLS
            </h2>
            <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto">
              Technical stacks represented as glowing planets with animated
              proficiency, and the soft skills that make projects actually ship.
            </p>
          </div>

          {/* Hard / Soft toggle */}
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

          {/* Skills grid */}
          <AnimatePresence mode="wait">
            {skillType === "hard" ? (
              <motion.div
                key="hard-skills"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 lg:grid-cols-3 gap-4"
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
                className="grid grid-cols-2 lg:grid-cols-3 gap-4"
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
                        <p className="text-lg font-semibold text-white">{skill.name}</p>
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
  );
}
