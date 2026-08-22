import { motion } from "framer-motion";
import { Download, ChevronDown } from "lucide-react";

interface HomeSectionProps {
  started: boolean;
}

export default function HomeSection({ started }: HomeSectionProps) {
  return (
    <section
      id="home-section"
      className="h-screen relative flex flex-col p-8 md:p-16 md:justify-center overflow-hidden"
    >
      {/* Dark gradient at bottom on mobile so text is readable over 3D scene */}
      <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none md:hidden z-0" />

      {started && (
        <>
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="max-w-xl pointer-events-auto mt-auto md:mt-0 mb-0 md:mb-12 relative z-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-bold tracking-widest">
                FULL STACK DEVELOPER
              </span>
              <div className="h-px w-12 bg-blue-500/50" />
            </div>

            <h2 className="text-3xl md:text-8xl font-black text-white leading-none mb-4 md:mb-6 tracking-tighter">
              PICH
              <br />
              <span className="text-sky-400 drop-shadow-[0_0_25px_rgba(56,189,248,0.9)]">
                PHEARO
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-sm">
              Architecting digital worlds with React, Laravel, and immersive 3D
              technologies.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/Krang_Pichphearo_AI_Product_Builder_CV.pdf"
                download="Krang_Pichphearo_AI_Product_Builder_CV.pdf"
                className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:bg-white/10 hover:border-blue-500/30 transition-all active:scale-95 cursor-pointer"
              >
                <Download className="w-4 h-4 text-blue-400" />
                <span>Download CV</span>
              </a>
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
  );
}
