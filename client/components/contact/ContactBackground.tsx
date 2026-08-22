import { motion } from "framer-motion";

const ALIEN_SYMBOLS = "⟐⟡⟢⟣⟤⟥⬡⬢⬣⎔⏣⏥⌬⌭⌮⍟⎈⏚⏛⟐⟡⟢⟣⟤⟥⬡⬢⬣⎔⏣";

/**
 * Decorative background layers for the contact section:
 * floating particles, volumetric light, alien symbol columns, energy lines.
 * Purely visual — no interaction.
 */
export default function ContactBackground() {
  return (
    <>
      {/* === BACKGROUND PARTICLE FIELD === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background:
                i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#a855f7" : "#3b82f6",
              boxShadow: `0 0 ${Math.random() * 8 + 4}px ${
                i % 3 === 0
                  ? "rgba(34,211,238,0.6)"
                  : i % 3 === 1
                    ? "rgba(168,85,247,0.6)"
                    : "rgba(59,130,246,0.6)"
              }`,
            }}
            animate={{
              y: [0, -(Math.random() * 60 + 20), 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
          />
        ))}

        {/* Volumetric light rays */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.04)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)] pointer-events-none" />
      </div>

      {/* === ALIEN SYMBOLS LAYER === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
        <div
          className="alien-symbols-grid absolute inset-0 font-mono text-cyan-400 text-xs leading-6 select-none"
          style={{ writingMode: "vertical-lr" }}
        >
          {Array.from({ length: 12 }).map((_, col) => (
            <motion.div
              key={`sym-col-${col}`}
              className="inline-block mx-4"
              animate={{ y: [-100, 100] }}
              transition={{
                duration: 20 + col * 2,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {ALIEN_SYMBOLS.split("").map((symbol, i) => (
                <span key={i} className="block">
                  {symbol}
                </span>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* === ENERGY LINES === */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="energyGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(34,211,238,0)" />
            <stop offset="50%" stopColor="rgba(34,211,238,0.3)" />
            <stop offset="100%" stopColor="rgba(168,85,247,0)" />
          </linearGradient>
          <linearGradient id="energyGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(168,85,247,0)" />
            <stop offset="50%" stopColor="rgba(59,130,246,0.25)" />
            <stop offset="100%" stopColor="rgba(34,211,238,0)" />
          </linearGradient>
        </defs>

        {/* Diagonal energy lines */}
        <line
          x1="5%"
          y1="15%"
          x2="35%"
          y2="40%"
          stroke="url(#energyGrad1)"
          strokeWidth="1"
          className="energy-line-1"
        />
        <line
          x1="95%"
          y1="20%"
          x2="65%"
          y2="45%"
          stroke="url(#energyGrad2)"
          strokeWidth="1"
          className="energy-line-2"
        />
        <line
          x1="10%"
          y1="85%"
          x2="40%"
          y2="60%"
          stroke="url(#energyGrad2)"
          strokeWidth="1"
          className="energy-line-1"
        />
        <line
          x1="90%"
          y1="80%"
          x2="60%"
          y2="55%"
          stroke="url(#energyGrad1)"
          strokeWidth="1"
          className="energy-line-2"
        />

        {/* Horizontal energy flow */}
        <line
          x1="0%"
          y1="50%"
          x2="25%"
          y2="50%"
          stroke="url(#energyGrad1)"
          strokeWidth="0.5"
          className="energy-line-3"
        />
        <line
          x1="75%"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="url(#energyGrad2)"
          strokeWidth="0.5"
          className="energy-line-3"
        />
      </svg>
    </>
  );
}
