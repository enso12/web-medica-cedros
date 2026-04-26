"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.18, duration: 0.8, ease: "easeOut" as const },
  }),
};

export function PapillonHero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#faf7f2" }}
    >
      {/* Warm top-left glow */}
      <div
        className="absolute top-0 left-0 w-[600px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(184,149,90,0.12) 0%, transparent 65%)",
        }}
      />
      {/* Burgundy bottom-right accent */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(114,47,55,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Decorative vertical lines */}
      <div
        className="absolute top-24 left-16 w-px h-32 hidden lg:block"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(184,149,90,0.3), transparent)" }}
      />
      <div
        className="absolute top-24 right-16 w-px h-32 hidden lg:block"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(184,149,90,0.3), transparent)" }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-28">
        {/* Eyebrow */}
        <motion.div
          custom={0}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span
            className="h-px w-12"
            style={{ background: "#b8955a" }}
          />
          <span
            className="text-xs tracking-[0.35em] uppercase font-medium"
            style={{ color: "#b8955a" }}
          >
            Desde 2009 · Toluca
          </span>
          <span
            className="h-px w-12"
            style={{ background: "#b8955a" }}
          />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          custom={1}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="font-bold leading-tight tracking-tight mb-6"
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
            color: "#1a1207",
          }}
        >
          El arte de la crepa
          <br />
          <span style={{ color: "#b8955a" }}>en el corazón</span>
          <br />
          de Toluca.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={2}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ color: "#6b6457" }}
        >
          Crepas artesanales, café de especialidad y repostería fina.
          Una experiencia gastronómica que celebra la tradición francesa
          con el alma de Toluca.
        </motion.p>

        {/* Location */}
        <motion.p
          custom={3}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 text-sm mb-12"
          style={{ color: "#9a8878" }}
        >
          <MapPin className="w-3.5 h-3.5" style={{ color: "#b8955a" }} />
          Paseo Colón · Centro, Toluca de Lerdo
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={4}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="inline-flex items-center gap-2 font-medium text-sm px-8 py-4 rounded transition-all duration-300"
            style={{ background: "#1a1207", color: "#faf7f2", letterSpacing: "0.06em" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#b8955a")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#1a1207")}
          >
            Explorar el Menú
          </a>
          <a
            href="https://wa.me/527221234567?text=Hola!%20Quisiera%20hacer%20una%20reservación%20en%20Papillon"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm px-8 py-4 rounded border transition-all duration-300"
            style={{
              color: "#1a1207",
              borderColor: "rgba(26,18,7,0.2)",
              letterSpacing: "0.04em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#b8955a";
              e.currentTarget.style.color = "#b8955a";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(26,18,7,0.2)";
              e.currentTarget.style.color = "#1a1207";
            }}
          >
            Reservar Mesa
          </a>
        </motion.div>

        {/* Decorative ornament */}
        <motion.div
          custom={5}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="mt-20 flex items-center justify-center gap-4"
        >
          <span className="h-px w-20" style={{ background: "rgba(26,18,7,0.1)" }} />
          <span className="text-lg" style={{ color: "#b8955a" }}>✦</span>
          <span className="h-px w-20" style={{ background: "rgba(26,18,7,0.1)" }} />
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={6}
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 max-w-md mx-auto mt-10 mb-8"
        >
          {[
            { value: "15+", label: "Años de tradición" },
            { value: "40+", label: "Variedades de crepa" },
            { value: "∞", label: "Tazas de café" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`text-center py-4 ${i !== 2 ? "border-r" : ""}`}
              style={{ borderColor: "rgba(26,18,7,0.08)" }}
            >
              <p
                className="text-2xl font-bold"
                style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  color: "#b8955a",
                }}
              >
                {stat.value}
              </p>
              <p className="text-xs mt-1" style={{ color: "#9a8878" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
