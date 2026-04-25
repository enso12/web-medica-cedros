"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Dumbbell,
  Flame,
  Heart,
  Salad,
  Users,
} from "lucide-react";

const servicios = [
  {
    icon: Dumbbell,
    title: "Musculación & Pesas",
    description:
      "Zona libre con más de 200 piezas de equipo. Mancuernas de 2 a 60 kg, barras olímpicas, racks de sentadilla y jaula de potencia para entrenamiento serio.",
    tag: "Disponible 24/7",
    accent: "#a3e635",
  },
  {
    icon: Flame,
    title: "CrossFit & Funcional",
    description:
      "Box dedicado con kettlebells, TRX, battle ropes y rig de 12 estaciones. Clases HIIT a las 6am, 8am, 6pm y 8pm de lunes a sábado.",
    tag: "12 clases/semana",
    accent: "#f97316",
  },
  {
    icon: Activity,
    title: "Cardio & Máquinas",
    description:
      "60 equipos cardiovasculares: cintas Matrix, bicicletas Spin, escaladoras StairMaster y remos Concept2. Todos con pantalla integrada.",
    tag: "60 equipos",
    accent: "#22d3ee",
  },
  {
    icon: Users,
    title: "Clases Grupales",
    description:
      "Zumba, Spinning, Body Pump, Yoga y Pilates. Instructores certificados y grupos de máximo 20 personas para atención personalizada.",
    tag: "30+ clases/semana",
    accent: "#a855f7",
  },
  {
    icon: Salad,
    title: "Nutrición Deportiva",
    description:
      "Consultas con nutriólogos especializados en deporte. Planes de alimentación personalizados, suplementación y seguimiento mensual incluido en membresía Elite.",
    tag: "Asesoría personalizada",
    accent: "#4ade80",
  },
  {
    icon: Heart,
    title: "Evaluación Física",
    description:
      "Análisis de composición corporal con bioimpedancia, prueba de VO2, evaluación postural y diseño de plan de entrenamiento 100% personalizado.",
    tag: "Incluida al inscribirse",
    accent: "#fb923c",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

export function GymServicios() {
  return (
    <section id="servicios" className="py-28 px-4 bg-[#060606]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center md:text-left"
        >
          <p
            className="font-mono text-xs tracking-[0.25em] uppercase mb-3"
            style={{ color: "#a3e635" }}
          >
            // servicios
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Todo lo que necesitas
            <br />
            <span style={{ color: "#64748b" }}>en un solo lugar.</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {servicios.map((servicio, i) => {
            const Icon = servicio.icon;
            return (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="group relative rounded-xl p-6 overflow-hidden cursor-default"
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  transition: "border-color 0.3s, background 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${servicio.accent}35`;
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.025)";
                }}
              >
                {/* Glow */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: servicio.accent }}
                />

                <div className="relative">
                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{
                      background: `${servicio.accent}15`,
                      border: `1px solid ${servicio.accent}25`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: servicio.accent }} />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white mb-2">
                    {servicio.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748b" }}>
                    {servicio.description}
                  </p>

                  {/* Tag */}
                  <span
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full"
                    style={{
                      color: servicio.accent,
                      background: `${servicio.accent}12`,
                      border: `1px solid ${servicio.accent}22`,
                    }}
                  >
                    {servicio.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
