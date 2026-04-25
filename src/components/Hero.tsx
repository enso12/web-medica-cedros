"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.14,
      duration: 0.65,
      ease: "easeOut" as const,
    },
  }),
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Central radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(34,211,238,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Purple accent bottom-right */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(168,85,247,0.08) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full">
        {/* Location badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#64748b] mb-8 border border-[rgba(255,255,255,0.07)] rounded-full px-4 py-1.5 bg-[rgba(255,255,255,0.02)]"
        >
          <MapPin className="w-3 h-3 text-[#22d3ee]" />
          Toluca, Estado de México
        </motion.div>

        {/* Main name */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[clamp(4rem,15vw,10rem)] font-black tracking-tighter leading-none mb-3 select-none"
          style={{
            background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.55) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          ERICK
          <span style={{ WebkitTextFillColor: "#22d3ee" }}>.</span>
        </motion.h1>

        {/* Handle */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-mono text-[#22d3ee] text-sm md:text-base tracking-[0.35em] uppercase mb-5"
        >
          erick_omg
        </motion.p>

        {/* Role description */}
        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-lg md:text-xl text-[#94a3b8] mb-10 max-w-xl mx-auto leading-relaxed"
        >
          Estudiante de{" "}
          <span className="text-white font-semibold">Ingeniería de Software</span>
          {" & "}
          <span className="font-semibold" style={{ color: "#a855f7" }}>
            Ciberseguridad
          </span>
          . Construyendo desde Arch Linux.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 font-mono font-bold text-sm px-6 py-3 rounded-md text-black transition-all duration-200"
            style={{ background: "#22d3ee" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#06b6d4")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#22d3ee")}
          >
            Ver Proyectos
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-sm px-6 py-3 rounded-md text-[#94a3b8] border border-[rgba(255,255,255,0.1)] transition-all duration-200 hover:border-[rgba(255,255,255,0.22)] hover:text-white"
          >
            <span className="text-[#22d3ee]">$</span> whoami
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator line */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: 1.4, duration: 0.8, ease: "easeOut" }}
        style={{ transformOrigin: "top" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div
          className="w-px h-14"
          style={{
            background: "linear-gradient(to bottom, transparent, rgba(34,211,238,0.5))",
          }}
        />
      </motion.div>
    </section>
  );
}
