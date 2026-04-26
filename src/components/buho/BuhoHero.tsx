"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Star } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.16, duration: 0.75, ease: "easeOut" as const },
  }),
};

export function BuhoHero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#faf6f0" }}
    >
      {/* Warm background gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 15% 20%, rgba(181,69,27,0.08) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(125,140,92,0.08) 0%, transparent 50%)",
        }}
      />

      {/* Decorative grain texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px",
        }}
      />

      {/* Vertical accent lines */}
      <div
        className="absolute top-28 left-14 w-px h-28 hidden lg:block"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(181,69,27,0.25), transparent)" }}
      />
      <div
        className="absolute top-28 right-14 w-px h-28 hidden lg:block"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(181,69,27,0.25), transparent)" }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-28 pb-20">
        {/* Eyebrow */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="h-px w-10" style={{ background: "#b5451b" }} />
          <span
            className="text-xs tracking-[0.35em] uppercase font-medium"
            style={{ color: "#b5451b" }}
          >
            Desde la madrugada · Capultitlán, Toluca
          </span>
          <span className="h-px w-10" style={{ background: "#b5451b" }} />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-bold leading-tight tracking-tight mb-6"
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(2.8rem, 8vw, 6rem)",
            color: "#2c1810",
          }}
        >
          El sabor de hogar
          <br />
          <span style={{ color: "#b5451b" }}>en el corazón de</span>
          <br />
          Capultitlán.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ color: "#8b6f5e" }}
        >
          Chilaquiles artesanales, café de olla en barro y pan de dulce recién horneado.
          Un desayuno que te hace querer quedarte.
        </motion.p>

        {/* Info pills */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          <span
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(181,69,27,0.1)",
              color: "#8c3414",
              border: "1px solid rgba(181,69,27,0.15)",
            }}
          >
            <MapPin size={12} />
            Calle Morelos 121, Capultitlán
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(92,61,46,0.08)",
              color: "#5c3d2e",
              border: "1px solid rgba(92,61,46,0.12)",
            }}
          >
            <Clock size={12} />
            7:00 – 15:00 · Todos los días
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(125,140,92,0.1)",
              color: "#556140",
              border: "1px solid rgba(125,140,92,0.2)",
            }}
          >
            <Star size={12} />
            4.9 · 300+ reseñas
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="inline-flex items-center gap-2 font-semibold text-sm px-8 py-4 rounded-xl transition-all duration-300"
            style={{ background: "#b5451b", color: "#faf6f0", letterSpacing: "0.04em" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#8c3414")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#b5451b")}
          >
            Ver el Menú de Hoy
          </a>
          <a
            href="https://wa.me/527221234567?text=Hola!%20Quisiera%20una%20mesa%20en%20El%20B%C3%BAho"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm px-8 py-4 rounded-xl border transition-all duration-300"
            style={{
              color: "#2c1810",
              borderColor: "rgba(44,24,16,0.2)",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#b5451b";
              e.currentTarget.style.color = "#b5451b";
              e.currentTarget.style.background = "rgba(181,69,27,0.04)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(44,24,16,0.2)";
              e.currentTarget.style.color = "#2c1810";
              e.currentTarget.style.background = "transparent";
            }}
          >
            Reservar Mesa
          </a>
        </motion.div>

        {/* Ornament */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-20 flex items-center justify-center gap-4"
        >
          <span className="h-px w-16" style={{ background: "rgba(44,24,16,0.1)" }} />
          <span style={{ color: "#b5451b", fontSize: "1.1rem" }}>✦</span>
          <span className="h-px w-16" style={{ background: "rgba(44,24,16,0.1)" }} />
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 max-w-md mx-auto mt-8"
        >
          {[
            { value: "7 AM", label: "Abrimos cada día" },
            { value: "25+", label: "Platillos del menú" },
            { value: "♥", label: "Recetas de familia" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`text-center py-4 ${i !== 2 ? "border-r" : ""}`}
              style={{ borderColor: "rgba(44,24,16,0.08)" }}
            >
              <p
                className="text-2xl font-bold"
                style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  color: "#b5451b",
                }}
              >
                {stat.value}
              </p>
              <p className="text-xs mt-1" style={{ color: "#8b6f5e" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
