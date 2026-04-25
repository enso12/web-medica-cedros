"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, Shield, Star } from "lucide-react";

export function AutolavadoHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#08080b]">
      {/* Carbon texture grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.03) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Primary electric blue glow — bottom center */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom, rgba(56,189,248,0.14) 0%, rgba(14,165,233,0.06) 30%, transparent 70%)",
        }}
      />
      {/* Cyan spot top-left */}
      <div
        className="absolute -top-24 -left-24 w-[500px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(6,182,212,0.07) 0%, transparent 60%)",
        }}
      />

      {/* Mirror reflection line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.4) 50%, transparent 100%)",
        }}
      />

      {/* Abstract car silhouette — pure CSS shape */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[180px] pointer-events-none opacity-[0.035]">
        <div
          className="absolute bottom-0 left-[10%] right-[10%] h-[60px] rounded-t-[50%]"
          style={{ background: "linear-gradient(to top, #38bdf8, transparent)" }}
        />
        <div
          className="absolute bottom-[55px] left-[22%] right-[22%] h-[80px] rounded-t-[40%]"
          style={{ background: "linear-gradient(to top, #38bdf8, transparent)" }}
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full pt-24">
        {/* Top badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          <span
            className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border"
            style={{
              color: "#38bdf8",
              background: "rgba(56,189,248,0.07)",
              borderColor: "rgba(56,189,248,0.18)",
            }}
          >
            <MapPin className="w-3 h-3" />
            Calle Cuauhtémoc, Capultitlán
          </span>
          <span
            className="inline-flex items-center gap-1 text-xs font-mono px-3 py-1.5 rounded-full border"
            style={{
              color: "#facc15",
              background: "rgba(250,204,21,0.07)",
              borderColor: "rgba(250,204,21,0.18)",
            }}
          >
            <Star className="w-3 h-3 fill-current" />
            4.7 · 280+ reseñas Google
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border"
            style={{
              color: "#4ade80",
              background: "rgba(74,222,128,0.07)",
              borderColor: "rgba(74,222,128,0.18)",
            }}
          >
            <Shield className="w-3 h-3" />
            +8 años de experiencia
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.7, ease: "easeOut" }}
          className="font-black leading-none tracking-tighter mb-6 select-none"
          style={{ fontSize: "clamp(2.8rem, 10vw, 7.5rem)" }}
        >
          <span className="block text-white">EL BRILLO QUE</span>
          <span
            className="block"
            style={{
              background:
                "linear-gradient(135deg, #38bdf8 0%, #06b6d4 50%, #0ea5e9 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            TU AUTO MERECE
          </span>
          <span className="block text-white" style={{ fontSize: "0.8em" }}>
            en el corazón de Capultitlán.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26, duration: 0.6, ease: "easeOut" }}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "#94a3b8" }}
        >
          Desde el lavado más rápido hasta la{" "}
          <span style={{ color: "#38bdf8" }} className="font-semibold">
            cera cerámica de nivel profesional.
          </span>{" "}
          Procesos técnicos de estética automotriz para que tu vehículo siempre luzca impecable.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16"
        >
          <a
            href="https://wa.me/527221234567?text=Hola!%20Quiero%20agendar%20un%20servicio%20en%20Autolavado%20Marco"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-bold text-sm px-8 py-4 rounded-lg transition-all duration-200 tracking-wide"
            style={{ background: "#0ea5e9", color: "#fff" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0284c7")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0ea5e9")}
          >
            Agendar por WhatsApp
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 font-mono text-sm px-8 py-4 rounded-lg border transition-all duration-200"
            style={{ color: "#94a3b8", borderColor: "rgba(255,255,255,0.1)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#ffffff";
              e.currentTarget.style.borderColor = "rgba(56,189,248,0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#94a3b8";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.52, duration: 0.7 }}
          className="grid grid-cols-3 max-w-lg mx-auto"
        >
          {[
            { value: "8+", label: "Años en Capultitlán" },
            { value: "15K+", label: "Autos atendidos" },
            { value: "100%", label: "Satisfacción garantizada" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`text-center py-4 ${i !== 2 ? "border-r" : ""}`}
              style={{ borderColor: "rgba(255,255,255,0.07)" }}
            >
              <p className="text-2xl font-black" style={{ color: "#38bdf8" }}>
                {stat.value}
              </p>
              <p className="text-xs font-mono mt-1" style={{ color: "#475569" }}>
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
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span
          className="text-[10px] font-mono tracking-widest uppercase"
          style={{ color: "#334155" }}
        >
          scroll
        </span>
        <ChevronDown
          className="w-4 h-4 animate-bounce"
          style={{ color: "#334155" }}
        />
      </motion.div>
    </section>
  );
}
