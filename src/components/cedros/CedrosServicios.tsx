"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

const servicios = [
  {
    title: "Programa de Vacunación Integral",
    badge: "Adultos e Infantil",
    badgeColor: "#059669",
    badgeBg: "#F0FDF4",
    items: [
      "Vacunas del esquema básico SEP (infantil)",
      "Influenza estacional y neumococo (adultos)",
      "Hepatitis A y B, Tétanos, Varicela",
      "Vacunas de viajero bajo consulta",
      "Carnet de vacunación actualizado",
    ],
    cta: "Ver esquemas disponibles",
    accent: "#059669",
    bg: "linear-gradient(135deg, #F0FDF4 0%, #ffffff 100%)",
    border: "rgba(5,150,105,0.15)",
  },
  {
    title: "Control de Diabetes Mellitus",
    badge: "Programa crónico",
    badgeColor: "#0369a1",
    badgeBg: "#EFF6FF",
    items: [
      "Diagnóstico y clasificación (Tipo 1 / Tipo 2)",
      "Plan nutricional personalizado",
      "Ajuste de medicamento e insulinas",
      "Monitoreo de Hemoglobina A1C",
      "Prevención de complicaciones renales y visuales",
    ],
    cta: "Agendar valoración",
    accent: "#0369a1",
    bg: "linear-gradient(135deg, #EFF6FF 0%, #ffffff 100%)",
    border: "rgba(3,105,161,0.15)",
  },
  {
    title: "Control de Hipertensión Arterial",
    badge: "Seguimiento continuo",
    badgeColor: "#0369a1",
    badgeBg: "#EFF6FF",
    items: [
      "Evaluación cardiovascular completa",
      "Ajuste de tratamiento antihipertensivo",
      "Electrocardiograma en clínica",
      "Seguimiento con nefrología si hay daño renal",
      "Educación para el autocontrol en casa",
    ],
    cta: "Consultar disponibilidad",
    accent: "#0369a1",
    bg: "linear-gradient(135deg, #EFF6FF 0%, #ffffff 100%)",
    border: "rgba(3,105,161,0.15)",
  },
];

export function CedrosServicios() {
  return (
    <section
      id="servicios"
      className="py-24 px-4"
      style={{ background: "#ffffff" }}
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
            style={{ background: "#F0FDF4", color: "#059669" }}
          >
            Servicios Destacados
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ color: "#0f172a" }}
          >
            Tu salud merece
            <span style={{ color: "#059669" }}> atención continua</span>
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "#475569" }}>
            Más allá de la consulta aislada, diseñamos programas de seguimiento adaptados
            a tus necesidades y las de tu familia.
          </p>
        </motion.div>

        {/* Service cards — stacked on mobile, 3-col on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {servicios.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
              className="rounded-2xl p-7 flex flex-col"
              style={{
                background: s.bg,
                border: `1px solid ${s.border}`,
                boxShadow: "0 2px 10px rgba(15,23,42,0.04)",
              }}
            >
              {/* Badge */}
              <span
                className="self-start text-[11px] font-bold px-2.5 py-1 rounded-full mb-4"
                style={{ background: s.badgeBg, color: s.badgeColor }}
              >
                {s.badge}
              </span>

              <h3 className="text-lg font-bold mb-4" style={{ color: "#0f172a" }}>
                {s.title}
              </h3>

              {/* Checklist */}
              <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={14}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: s.accent }}
                    />
                    <span className="text-sm leading-snug" style={{ color: "#334155" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/527221234567?text=Hola!%20Quisiera%20informes%20sobre%20un%20servicio%20de%20la%20Cl%C3%ADnica%20Los%20Cedros"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-200"
                style={{ color: s.accent }}
              >
                {s.cta}
                <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
