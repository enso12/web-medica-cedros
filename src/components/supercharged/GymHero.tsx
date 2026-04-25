"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, Star } from "lucide-react";

export function GymHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060606]">
      {/* Neon grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(163,230,53,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Bottom-left green glow */}
      <div
        className="absolute -bottom-32 -left-32 w-[700px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(163,230,53,0.12) 0%, transparent 65%)",
        }}
      />
      {/* Top-right orange glow */}
      <div
        className="absolute -top-20 -right-20 w-[500px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(249,115,22,0.08) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full pt-20">
        {/* Location + Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <span
            className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border"
            style={{
              color: "#a3e635",
              background: "rgba(163,230,53,0.08)",
              borderColor: "rgba(163,230,53,0.2)",
            }}
          >
            <MapPin className="w-3 h-3" />
            Toluca, Estado de México
          </span>
          <span
            className="inline-flex items-center gap-1 text-xs font-mono px-3 py-1.5 rounded-full border"
            style={{
              color: "#facc15",
              background: "rgba(250,204,21,0.08)",
              borderColor: "rgba(250,204,21,0.2)",
            }}
          >
            <Star className="w-3 h-3 fill-current" />
            4.8 · 340+ reseñas
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: "easeOut" }}
          className="font-black leading-none tracking-tighter mb-6 select-none"
          style={{ fontSize: "clamp(3.2rem, 12vw, 8rem)" }}
        >
          <span className="block text-white">FORJA TU</span>
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #a3e635 0%, #65a30d 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            VERSIÓN MÁS
          </span>
          <span className="block text-white">FUERTE.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "#94a3b8" }}
        >
          Musculación, CrossFit y nutrición deportiva en el corazón de Toluca.
          Equipos de última generación, entrenadores certificados y{" "}
          <span style={{ color: "#a3e635" }} className="font-semibold">
            primera semana completamente gratis.
          </span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16"
        >
          <a
            href="https://wa.me/527221234567?text=Hola!%20Quiero%20información%20sobre%20membresías"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-black text-sm px-8 py-4 rounded-lg transition-all duration-200 tracking-wide uppercase"
            style={{ background: "#a3e635", color: "#000" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#84cc16")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#a3e635")}
          >
            Empieza Gratis
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 font-mono text-sm px-8 py-4 rounded-lg border transition-all duration-200"
            style={{
              color: "#94a3b8",
              borderColor: "rgba(255,255,255,0.1)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#ffffff";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#94a3b8";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="grid grid-cols-3 max-w-xl mx-auto"
        >
          {[
            { value: "300+", label: "Equipos" },
            { value: "15+", label: "Entrenadores" },
            { value: "5,000+", label: "Miembros activos" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`text-center py-4 ${i !== 2 ? "border-r" : ""}`}
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <p
                className="text-2xl font-black"
                style={{ color: "#a3e635" }}
              >
                {stat.value}
              </p>
              <p className="text-xs font-mono mt-1" style={{ color: "#64748b" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase" style={{ color: "#4a5568" }}>
          scroll
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" style={{ color: "#4a5568" }} />
      </motion.div>
    </section>
  );
}
