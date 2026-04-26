"use client";

import { motion } from "framer-motion";
import { Heart, Shield, Droplets, ShieldCheck, Activity, AlertCircle, ArrowRight } from "lucide-react";

const especialidades = [
  {
    icon: Heart,
    name: "Medicina Interna",
    desc: "Diagnóstico y tratamiento integral de enfermedades del adulto. Seguimiento continuo y preventivo.",
    color: "#0369a1",
    bg: "#EFF6FF",
  },
  {
    icon: Shield,
    name: "Infectología",
    desc: "Manejo de infecciones agudas y crónicas, enfermedades transmisibles y seguimiento especializado.",
    color: "#059669",
    bg: "#F0FDF4",
  },
  {
    icon: Droplets,
    name: "Nefrología",
    desc: "Atención de enfermedades renales, hipertensión de origen renal y cuidado del paciente en diálisis.",
    color: "#0369a1",
    bg: "#EFF6FF",
  },
  {
    icon: ShieldCheck,
    name: "Vacunación",
    desc: "Esquemas completos de vacunación para adultos e infantil. Vacunas de importación disponibles.",
    color: "#059669",
    bg: "#F0FDF4",
  },
  {
    icon: Activity,
    name: "Enfermedades Crónicas",
    desc: "Control y seguimiento de Diabetes Mellitus, Hipertensión Arterial y otras patologías crónicas.",
    color: "#0369a1",
    bg: "#EFF6FF",
  },
  {
    icon: AlertCircle,
    name: "Urgencias 24h",
    desc: "Servicio de urgencias médicas disponible las 24 horas del día, los 7 días de la semana.",
    color: "#dc2626",
    bg: "#FEF2F2",
    urgent: true,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

export function CedrosEspecialidades() {
  return (
    <section
      id="especialidades"
      className="py-24 px-4"
      style={{ background: "#f8fafc" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block text-xs font-bold tracking-[0.28em] uppercase mb-4 px-3 py-1.5 rounded-full"
            style={{ background: "#EFF6FF", color: "#0369a1" }}
          >
            Nuestras Especialidades
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ color: "#0f172a" }}
          >
            Especialistas que cuidan
            <span style={{ color: "#0369a1" }}> cada detalle</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#475569" }}>
            Contamos con médicos especialistas certificados para atenderte en las áreas
            que más importan para tu salud y bienestar.
          </p>
        </motion.div>

        {/* Grid — 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {especialidades.map((esp, i) => {
            const Icon = esp.icon;
            return (
              <motion.div
                key={esp.name}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                className="group relative rounded-2xl p-6 transition-all duration-300"
                style={{
                  background: "#ffffff",
                  border: esp.urgent
                    ? "1px solid rgba(220,38,38,0.15)"
                    : "1px solid rgba(3,105,161,0.08)",
                  boxShadow: "0 1px 6px rgba(15,23,42,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = esp.urgent
                    ? "rgba(220,38,38,0.35)"
                    : "rgba(3,105,161,0.22)";
                  e.currentTarget.style.boxShadow = esp.urgent
                    ? "0 8px 28px rgba(220,38,38,0.09)"
                    : "0 8px 28px rgba(3,105,161,0.09)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = esp.urgent
                    ? "rgba(220,38,38,0.15)"
                    : "rgba(3,105,161,0.08)";
                  e.currentTarget.style.boxShadow = "0 1px 6px rgba(15,23,42,0.04)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* Urgencias ribbon */}
                {esp.urgent && (
                  <div
                    className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse"
                    style={{ background: "#FEE2E2", color: "#dc2626" }}
                  >
                    AHORA
                  </div>
                )}

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: esp.bg }}
                >
                  <Icon size={22} style={{ color: esp.color }} strokeWidth={1.8} />
                </div>

                <h3 className="text-base font-bold mb-2" style={{ color: "#0f172a" }}>
                  {esp.name}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748b" }}>
                  {esp.desc}
                </p>

                <a
                  href="https://wa.me/527221234567?text=Hola!%20Quisiera%20informes%20sobre%20la%20especialidad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold transition-all duration-200 group-hover:gap-2"
                  style={{ color: esp.color }}
                >
                  Consultar disponibilidad
                  <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
