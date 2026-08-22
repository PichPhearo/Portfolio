import { motion } from "framer-motion";
import ContactBackground from "../contact/ContactBackground";
import ContactForm from "../contact/ContactForm";
import SocialLinks from "../contact/SocialLinks";

interface ContactSectionProps {
  started: boolean;
}

export default function ContactSection({ started }: ContactSectionProps) {
  return (
    <section
      id="contact-section"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8 md:px-24 py-24 overflow-hidden"
    >
      {started && (
        <>
          <ContactBackground />

          {/* Terminal header */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center space-y-4 mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400/60" />
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-cyan-400/80">
                Signal Active • Channel Open
              </span>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/60" />
            </div>

            <h2 className="text-3xl md:text-5xl font-black tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]">
                COMMUNICATION TERMINAL
              </span>
            </h2>
            <p className="text-sm text-gray-400 max-w-lg mx-auto font-mono">
              &gt; Establishing secure channel... Ready to receive transmissions.
            </p>
          </motion.div>

          {/* Holographic panel */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full max-w-3xl pointer-events-auto relative z-10"
          >
            {/* Corner brackets */}
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-cyan-400/70 rounded-tl-lg shadow-[0_0_15px_rgba(34,211,238,0.3)]" />
            <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-purple-400/70 rounded-tr-lg shadow-[0_0_15px_rgba(168,85,247,0.3)]" />
            <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-purple-400/70 rounded-bl-lg shadow-[0_0_15px_rgba(168,85,247,0.3)]" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-cyan-400/70 rounded-br-lg shadow-[0_0_15px_rgba(34,211,238,0.3)]" />

            <div className="relative p-[1.5px] rounded-2xl overflow-hidden">
              <div className="absolute inset-0 rounded-2xl alien-border-spin" />

              <div className="relative rounded-2xl bg-slate-950/60 backdrop-blur-2xl border border-white/[0.06] overflow-hidden">
                {/* Scan line */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <motion.div
                    className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
                    animate={{ top: ["0%", "100%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                </div>

                {/* Grid overlay */}
                <div
                  className="absolute inset-0 opacity-[0.03] pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(34,211,238,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.4) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />

                {/* Glow blobs */}
                <div className="absolute -top-40 -left-40 w-80 h-80 bg-cyan-500/[0.07] blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-500/[0.07] blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-blue-500/[0.04] blur-[100px] rounded-full pointer-events-none" />

                {/* Panel header bar */}
                <div className="flex items-center justify-between px-6 py-3 border-b border-cyan-400/10 bg-cyan-950/20">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-pulse" />
                      <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                      <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                    </div>
                    <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-cyan-400/60">
                      ⟐ xeno_comm_v4.2
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-purple-400/50 tracking-wider">⏣ ENCRYPTED</span>
                    <span className="text-[9px] font-mono text-cyan-400/50">◈ ACTIVE</span>
                  </div>
                </div>

                {/* Form */}
                <div className="relative p-8 md:p-12 space-y-8">
                  <ContactForm />

                  {/* Status bar */}
                  <div className="flex items-center justify-between text-[9px] font-mono text-gray-600 border-t border-white/[0.04] pt-4">
                    <span>⎔ Latency: 0.003ms</span>
                    <span className="text-cyan-400/40">⟐ Protocol: Quantum-Encrypted ⟐</span>
                    <span>⏚ Buffer: Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <SocialLinks />
        </>
      )}
    </section>
  );
}
