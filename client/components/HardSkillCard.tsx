import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { type HardSkill } from "./data/skills";

export default function HardSkillCard({
  skill,
  index,
}: {
  skill: HardSkill;
  index: number;
}) {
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
      initial={{ opacity: 0, y: 30 }}
      animate={{
        opacity: isInView ? 1 : 0,
        y: isInView ? 0 : 30,
      }}
      transition={{
        opacity: { duration: 0.4, delay: index * 0.08 },
        y: { duration: 0.4, delay: index * 0.08 },
      }}
      whileHover={{ scale: 1.02, y: -4 }}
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
          <span className="text-sm font-mono text-cyan-200">{displayValue}%</span>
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
