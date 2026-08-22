import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { User, AtSign, MessageSquare, Send } from "lucide-react";

type ContactStatus = "idle" | "sending" | "success" | "error";

const isEmailFormatValid = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function ContactForm() {
  const [contactStatus, setContactStatus] = useState<ContactStatus>("idle");
  const resetTimerRef = useRef<number | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (contactStatus === "sending") return;
    setContactStatus("sending");

    const form = e.currentTarget;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;

    if (emailInput && !isEmailFormatValid(emailInput.value)) {
      emailInput.setCustomValidity("Please enter a valid email address.");
      emailInput.reportValidity();
      setContactStatus("idle");
      return;
    }

    if (emailInput) emailInput.setCustomValidity("");

    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xkoegkzd", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (response.ok) {
        setContactStatus("success");
        form.reset();
      } else {
        setContactStatus("error");
      }
    } catch (error) {
      console.error("Failed to send transmission", error);
      setContactStatus("error");
    }

    // Auto-reset feedback after 4s
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setContactStatus("idle"), 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
      {/* Name */}
      <div className="relative group">
        <label className="block text-[10px] font-mono uppercase tracking-[0.3em] text-cyan-400/70 mb-2">
          ⟡ Identifier
        </label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-400/40 group-focus-within:text-cyan-300 group-focus-within:drop-shadow-[0_0_8px_rgba(34,211,238,0.6)] transition-all duration-300" />
          <input
            type="text"
            placeholder="Enter your name..."
            name="name"
            required
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-cyan-950/20 border border-cyan-400/15 text-sm text-white placeholder-gray-600 font-mono outline-none focus:border-cyan-400/50 focus:bg-cyan-950/30 focus:shadow-[0_0_30px_rgba(34,211,238,0.1),inset_0_0_30px_rgba(34,211,238,0.05)] transition-all duration-300"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-cyan-400/30 group-focus-within:bg-cyan-400 group-focus-within:shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all" />
        </div>
        <motion.div
          className="absolute -left-6 top-1/2 w-4 h-px bg-gradient-to-r from-cyan-400/40 to-transparent hidden md:block"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {/* Email */}
      <div className="relative group">
        <label className="block text-[10px] font-mono uppercase tracking-[0.3em] text-purple-400/70 mb-2">
          ⟢ Signal Frequency
        </label>
        <div className="relative">
          <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-purple-400/40 group-focus-within:text-purple-300 group-focus-within:drop-shadow-[0_0_8px_rgba(168,85,247,0.6)] transition-all duration-300" />
          <input
            type="email"
            placeholder="Your email..."
            name="email"
            required
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-purple-950/15 border border-purple-400/15 text-sm text-white placeholder-gray-600 font-mono outline-none focus:border-purple-400/50 focus:bg-purple-950/25 focus:shadow-[0_0_30px_rgba(168,85,247,0.1),inset_0_0_30px_rgba(168,85,247,0.05)] transition-all duration-300"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-purple-400/30 group-focus-within:bg-purple-400 group-focus-within:shadow-[0_0_8px_rgba(168,85,247,0.8)] transition-all" />
        </div>
        <motion.div
          className="absolute -right-6 top-1/2 w-4 h-px bg-gradient-to-l from-purple-400/40 to-transparent hidden md:block"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </div>

      {/* Message */}
      <div className="relative group">
        <label className="block text-[10px] font-mono uppercase tracking-[0.3em] text-blue-400/70 mb-2">
          ⬡ Transmission Data
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-4 top-4 h-4 w-4 text-blue-400/40 group-focus-within:text-blue-300 group-focus-within:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)] transition-all duration-300" />
          <textarea
            placeholder="Compose your message..."
            name="message"
            rows={5}
            required
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-blue-950/15 border border-blue-400/15 text-sm text-white placeholder-gray-600 font-mono outline-none focus:border-blue-400/50 focus:bg-blue-950/25 focus:shadow-[0_0_30px_rgba(59,130,246,0.1),inset_0_0_30px_rgba(59,130,246,0.05)] transition-all duration-300 resize-none"
          />
          <div className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-blue-400/30 group-focus-within:bg-blue-400 group-focus-within:shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-all" />
        </div>
        <motion.div
          className="absolute -left-6 top-1/3 w-4 h-px bg-gradient-to-r from-blue-400/40 to-transparent hidden md:block"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>

      {/* Submit button */}
      <motion.button
        type="submit"
        disabled={contactStatus === "sending"}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className="group/btn relative w-full py-4 rounded-xl font-bold text-sm uppercase tracking-[0.25em] text-white overflow-hidden cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/60 via-blue-600/60 to-purple-600/60 transition-all duration-500" />
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 opacity-0 group-hover/btn:opacity-40 transition-opacity duration-500" />
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 opacity-0 group-hover/btn:opacity-20 blur-xl transition-opacity duration-500" />
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover/btn:opacity-100"
            animate={{ top: ["-10%", "110%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <div className="absolute inset-0 rounded-xl border border-cyan-400/30 group-hover/btn:border-cyan-400/60 group-hover/btn:shadow-[0_0_40px_rgba(34,211,238,0.2)] transition-all duration-500" />
        <span className="relative z-10 flex items-center justify-center gap-3 font-mono">
          <Send className="h-4 w-4 group-hover/btn:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all" />
          {contactStatus === "sending" ? "Transmitting..." : "Send Message"}
        </span>
      </motion.button>

      {/* Status feedback */}
      <div className="min-h-[44px] flex items-center justify-center" aria-live="polite">
        {contactStatus === "success" && (
          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/70 bg-cyan-500/15 px-5 py-2 text-xs font-mono uppercase tracking-[0.35em] text-cyan-100 shadow-[0_0_25px_rgba(34,211,238,0.35)]">
            Transmission delivered
          </div>
        )}
        {contactStatus === "error" && (
          <div className="inline-flex items-center gap-3 rounded-full border border-rose-300/70 bg-rose-500/15 px-5 py-2 text-xs font-mono uppercase tracking-[0.35em] text-rose-100 shadow-[0_0_25px_rgba(244,63,94,0.35)]">
            Transmission failed, try again
          </div>
        )}
      </div>
    </form>
  );
}
