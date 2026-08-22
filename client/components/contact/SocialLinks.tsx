import { motion } from "framer-motion";
import { Github, Linkedin, Facebook, Send } from "lucide-react";

export default function SocialLinks() {
  const links = [
    {
      href: "https://github.com/PichPhearo",
      label: "GitHub",
      icon: <Github className="h-6 w-6 text-gray-500 group-hover:text-cyan-300 group-hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] transition-all duration-300" />,
      color: "cyan",
      borderHover: "hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]",
      border: "border-cyan-400/15",
      glow: "bg-cyan-400/20",
      labelHover: "group-hover:text-cyan-300",
    },
    {
      href: "https://www.linkedin.com/in/pich-phearo",
      label: "LinkedIn",
      icon: <Linkedin className="h-6 w-6 text-gray-500 group-hover:text-blue-400 group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.6)] transition-all duration-300" />,
      color: "blue",
      borderHover: "hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
      border: "border-blue-400/15",
      glow: "bg-blue-400/20",
      labelHover: "group-hover:text-blue-400",
    },
    {
      href: "https://www.facebook.com/phearo.kh.5",
      label: "Facebook",
      icon: <Facebook className="h-6 w-6 text-gray-500 group-hover:text-purple-400 group-hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.6)] transition-all duration-300" />,
      color: "purple",
      borderHover: "hover:border-purple-400/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
      border: "border-purple-400/15",
      glow: "bg-purple-400/20",
      labelHover: "group-hover:text-purple-400",
    },
    {
      href: "https://t.me/ZaDo05",
      label: "Telegram",
      icon: <Send className="h-6 w-6 text-gray-500 group-hover:text-cyan-300 group-hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] transition-all duration-300" />,
      color: "cyan",
      borderHover: "hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]",
      border: "border-cyan-400/15",
      glow: "bg-cyan-400/20",
      labelHover: "group-hover:text-cyan-300",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.7 }}
      className="relative z-10 mt-16 text-center space-y-8 pointer-events-auto"
    >
      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
        <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.4em] text-gray-500 flex items-center gap-2">
          <span className="text-cyan-400/40">⟢</span>
          Alternate Channels
          <span className="text-purple-400/40">⟣</span>
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent" />
      </div>

      {/* Icons */}
      <div className="flex items-center justify-center gap-5">
        {links.map(({ href, label, icon, border, borderHover, glow, labelHover }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="group relative"
          >
            <div className={`absolute inset-0 ${glow} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            <div className={`relative flex flex-col items-center gap-1 md:gap-2 px-4 py-4 md:px-6 rounded-2xl bg-slate-950/60 border ${border} backdrop-blur-xl ${borderHover} transition-all duration-300`}>
              {icon}
              <span className={`hidden md:block text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-gray-600 ${labelHover} transition-colors`}>
                {label}
              </span>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Copyright */}
      <div className="space-y-2 pt-4">
        <div className="flex items-center justify-center gap-2 text-[9px] font-mono text-gray-700">
          <span className="text-cyan-400/30">⟐</span>
          <span>System ID: PHEARO-2025</span>
          <span className="text-purple-400/30">⟐</span>
        </div>
        <p className="text-[10px] text-gray-600 tracking-wider font-mono">
          © 2025 Pich Phearo • Built with React & Three.js
        </p>
      </div>
    </motion.div>
  );
}
