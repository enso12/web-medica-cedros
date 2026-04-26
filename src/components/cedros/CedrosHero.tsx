"use client";

import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, ArrowRight, Phone } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.13, duration: 0.65, ease: "easeOut" as const },
  }),
};

const trustPoints = [
  "Especialistas certificados con amplia trayectoria",
  "Diagnóstico y seguimiento personalizado",
  "Urgencias médicas disponibles las 24 horas",
];

export function CedrosHero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{ background: "#ffffff" }}
    >
      {/* Background blobs */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[650px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(219,234,254,0.7) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(220,252,231,0.5) 0%, transparent 65%)",
        }}
      />

      {/* Dot grid subtle */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(rgba(3,105,161,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Copy */}
          <div>
            {/* Urgencias chip */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-semibold"
              style={{
                background: "rgba(220,252,231,0.9)",
                color: "#059669",
                border: "1px solid rgba(5,150,105,0.2)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "#059669" }}
              />
              Urgencias disponibles ahora · 24h / 7 días
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-bold leading-tight tracking-tight mb-5"
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.75rem)",
                color: "#0f172a",
                lineHeight: 1.12,
              }}
            >
              Atención médica
              <br />
              <span style={{ color: "#0369a1" }}>especializada</span> con
              <br />
              calidez humana
              <br />
              <span className="text-2xl md:text-3xl font-semibold" style={{ color: "#475569" }}>
                en Toluca.
              </span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-base leading-relaxed mb-7 max-w-lg"
              style={{ color: "#475569" }}
            >
              Medicina Interna, Infectología, Nefrología y más especialidades bajo un mismo techo.
              Atendemos tu salud y la de tu familia con tecnología de diagnóstico y trato personalizado.
            </motion.p>

            {/* Trust checklist */}
            <motion.ul
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-2.5 mb-8"
            >
              {trustPoints.map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} style={{ color: "#059669", flexShrink: 0 }} />
                  <span className="text-sm" style={{ color: "#334155" }}>{t}</span>
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="https://wa.me/527221234567?text=Hola!%20Quisiera%20pedir%20informes%20sobre%20la%20Cl%C3%ADnica%20Los%20Cedros"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-sm font-bold px-7 py-4 rounded-xl transition-all duration-200"
                style={{ background: "#0369a1", color: "#ffffff" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#075985")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#0369a1")}
              >
                Pedir informes
                <ArrowRight size={15} />
              </a>
              <a
                href="tel:+527221234567"
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold px-7 py-4 rounded-xl border transition-all duration-200"
                style={{
                  color: "#059669",
                  borderColor: "rgba(5,150,105,0.35)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(5,150,105,0.07)";
                  e.currentTarget.style.borderColor = "#059669";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(5,150,105,0.35)";
                }}
              >
                <Phone size={15} />
                Urgencias 24h
              </a>
            </motion.div>
          </div>

          {/* Right: Stats + specialties visual card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: "easeOut" }}
            className="relative"
          >
            {/* Main info card */}
            <div
              className="rounded-3xl p-8"
              style={{
                background: "linear-gradient(145deg, #EFF6FF 0%, #F0FDF4 100%)",
                border: "1px solid rgba(3,105,161,0.12)",
              }}
            >
              {/* Plus icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto"
                style={{ background: "linear-gradient(135deg, #0369a1, #059669)" }}
              >
                <Plus className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <h3
                className="text-center text-xl font-bold mb-2"
                style={{ color: "#0f172a" }}
              >
                Clínica Los Cedros
              </h3>
              <p
                className="text-center text-sm mb-6"
                style={{ color: "#475569" }}
              >
                Col. Ocho Cedros · Calle Eduardo González y Pichardo 1910-2B, Toluca, Edo. Méx.
              </p>

              {/* Stats */}
              <div
                className="grid grid-cols-3 gap-2 pt-5"
                style={{ borderTop: "1px solid rgba(3,105,161,0.12)" }}
              >
                {[
                  { value: "6+", label: "Especialidades" },
                  { value: "24h", label: "Urgencias" },
                  { value: "100%", label: "Compromiso" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-lg font-bold" style={{ color: "#0369a1" }}>
                      {s.value}
                    </p>
                    <p className="text-[11px]" style={{ color: "#64748b" }}>
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge: urgencias */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-3 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold shadow-lg"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(5,150,105,0.2)",
                boxShadow: "0 4px 16px rgba(5,150,105,0.12)",
                color: "#059669",
              }}
            >
              <AlertCircle size={13} />
              Urgencias · Ahora
            </motion.div>

            {/* Floating badge: NOM */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute -bottom-4 -left-3 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold shadow-lg"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(3,105,161,0.15)",
                boxShadow: "0 4px 16px rgba(3,105,161,0.1)",
                color: "#0369a1",
              }}
            >
              <CheckCircle2 size={13} />
              Médicos certificados
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #f8fafc)" }}
      />
    </section>
  );
}

// Re-export Plus to avoid import issues in parent
import { Plus } from "lucide-react";
