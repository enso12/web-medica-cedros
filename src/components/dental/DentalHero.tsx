"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Star, ArrowRight, CheckCircle2, Plus } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" as const },
  }),
};

const trustBadges = [
  { icon: ShieldCheck, text: "Datos de pacientes protegidos" },
  { icon: Cpu, text: "Tecnología de diagnóstico digital" },
  { icon: Star, text: "15+ años de experiencia clínica" },
];

export function DentalHero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{ background: "#ffffff" }}
    >
      {/* Background shapes */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top right, rgba(227,242,253,0.9) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom left, rgba(144,202,249,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            {/* Eyebrow pill */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-medium"
              style={{
                background: "#E3F2FD",
                color: "#1565C0",
                border: "1px solid rgba(21,101,192,0.15)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#1565C0" }}
              />
              Clínica Dental Metepec · Expertos en Estética & Salud
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-bold leading-tight tracking-tight mb-6"
              style={{
                fontSize: "clamp(2.4rem, 5.5vw, 4rem)",
                color: "#0d1b2a",
                lineHeight: 1.1,
              }}
            >
              Tu sonrisa en manos
              <br />
              de expertos y{" "}
              <span style={{ color: "#1565C0" }}>tecnología</span>
              <br />
              <span style={{ color: "#1565C0" }}>segura.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-base leading-relaxed mb-8 max-w-md"
              style={{ color: "#546e7a" }}
            >
              Ortodoncia, implantes, blanqueamiento y odontología pediátrica con
              los más altos estándares clínicos y protección total de tus datos personales.
            </motion.p>

            {/* Trust badges */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-2.5 mb-10"
            >
              {trustBadges.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} style={{ color: "#1565C0", flexShrink: 0 }} />
                  <span className="text-sm" style={{ color: "#37474f" }}>
                    {text}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#cita"
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold px-7 py-3.5 rounded-xl transition-all duration-200"
                style={{ background: "#1565C0", color: "#ffffff" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#0d47a1")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#1565C0")}
              >
                Agendar mi cita
                <ArrowRight size={15} />
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 text-sm font-medium px-7 py-3.5 rounded-xl border transition-all duration-200"
                style={{
                  color: "#1565C0",
                  borderColor: "rgba(21,101,192,0.25)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#E3F2FD";
                  e.currentTarget.style.borderColor = "#1565C0";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(21,101,192,0.25)";
                }}
              >
                Ver servicios
              </a>
            </motion.div>
          </div>

          {/* Right: Visual card stack */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            {/* Main card */}
            <div
              className="relative w-full max-w-sm rounded-3xl p-8"
              style={{
                background: "linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)",
                border: "1px solid rgba(21,101,192,0.15)",
              }}
            >
              {/* Cross icon large */}
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto"
                style={{ background: "#1565C0" }}
              >
                <Plus className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3
                className="text-center text-xl font-bold mb-2"
                style={{ color: "#0d1b2a" }}
              >
                Diagnóstico Digital
              </h3>
              <p className="text-center text-sm mb-6" style={{ color: "#546e7a" }}>
                Radiografías digitales, escáner 3D intraoral y planificación
                virtual de tu tratamiento.
              </p>

              {/* Stats row */}
              <div
                className="grid grid-cols-3 gap-2 pt-5"
                style={{ borderTop: "1px solid rgba(21,101,192,0.15)" }}
              >
                {[
                  { value: "98%", label: "Satisfacción" },
                  { value: "3K+", label: "Pacientes" },
                  { value: "15+", label: "Años" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <p
                      className="text-lg font-bold"
                      style={{ color: "#1565C0" }}
                    >
                      {s.value}
                    </p>
                    <p className="text-[10px]" style={{ color: "#546e7a" }}>
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge: SSL */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium shadow-lg"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(21,101,192,0.15)",
                boxShadow: "0 4px 16px rgba(21,101,192,0.12)",
                color: "#1565C0",
              }}
            >
              <ShieldCheck size={14} />
              SSL · Datos seguros
            </motion.div>

            {/* Floating badge: ISO */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-4 -left-4 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium shadow-lg"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(21,101,192,0.15)",
                boxShadow: "0 4px 16px rgba(21,101,192,0.12)",
                color: "#0d1b2a",
              }}
            >
              <Star size={14} style={{ color: "#1565C0" }} />
              Calidad certificada
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #f8fbff)",
        }}
      />
    </section>
  );
}
