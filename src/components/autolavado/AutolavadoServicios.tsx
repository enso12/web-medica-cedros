"use client";

import { motion } from "framer-motion";
import { Droplets, FlameKindling, Layers, Sparkles, Wind, Zap } from "lucide-react";

const serviciosPremium = [
  {
    icon: Sparkles,
    tier: "Detailing Premium",
    title: "Cera Cerámica (Coating)",
    description:
      "Protección de larga duración con polímeros cerámicos de grado profesional. Repele el agua, protege contra rayos UV y da un acabado espejo que puede durar hasta 2 años.",
    proceso: ["Lavado de preparación", "Descontaminado con arcilla", "Corrección de pintura", "Aplicación de coating"],
    duracion: "4–6 horas",
    accent: "#38bdf8",
    badge: "Pro",
  },
  {
    icon: Layers,
    tier: "Detailing Premium",
    title: "Pulido & Corrección de Pintura",
    description:
      "Eliminamos microrayones, remolinos y marcas de lavado mediante pulidoras de doble acción. La pintura queda como salida de agencia.",
    proceso: ["Lavado exhaustivo", "Evaluación con luz de detailing", "Pulido en 2 etapas", "Sellador de pintura"],
    duracion: "3–5 horas",
    accent: "#8b5cf6",
    badge: "Pro",
  },
  {
    icon: FlameKindling,
    tier: "Servicio Técnico",
    title: "Lavado de Motor a Detalle",
    description:
      "Limpieza profunda del compartimiento del motor con productos desengrasantes de bajo pH. Protege mangueras y cables del polvo y la humedad acumulada.",
    proceso: ["Protección de sensores", "Desengrase profundo", "Aclarado controlado", "Aplicación de protector"],
    duracion: "1.5–2 horas",
    accent: "#f97316",
    badge: "Técnico",
  },
  {
    icon: Wind,
    tier: "Servicio Técnico",
    title: "Descontaminado de Pintura",
    description:
      "Remoción de contaminantes ferruginosos (polvo de frenos, lluvia ácida) con gels especializados y arcilla decontaminante. Paso previo esencial a cualquier pulido.",
    proceso: ["Iron remover en carrocería", "Barro de arcilla", "Lubricación de arrastre", "Inspección final"],
    duracion: "1–1.5 horas",
    accent: "#06b6d4",
    badge: "Técnico",
  },
  {
    icon: Droplets,
    tier: "Servicio Estándar",
    title: "Limpieza de Vestiduras",
    description:
      "Aspirado profundo, limpieza de tablero y plásticos, shampoo para telas o limpiador para piel. Eliminamos manchas, olores y polvo acumulado.",
    proceso: ["Aspirado total", "Limpieza de superficies", "Tratamiento de manchas", "Acondicionador de piel"],
    duracion: "1–2 horas",
    accent: "#4ade80",
    badge: "Estándar",
  },
  {
    icon: Zap,
    tier: "Servicio Estándar",
    title: "Lavado Exterior Express",
    description:
      "Lavado de carrocería, limpieza de rines, abrillantado de neumáticos y secado a mano con microfibra. Rapidez sin sacrificar calidad.",
    proceso: ["Pre-lavado sin contacto", "Shampoo pH neutro", "Secado con microfibra", "Brillantador de llantas"],
    duracion: "45–60 min",
    accent: "#38bdf8",
    badge: "Estándar",
  },
];

const badgeColors: Record<string, string> = {
  Pro: "#8b5cf6",
  Técnico: "#f97316",
  Estándar: "#38bdf8",
};

const shimmerVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: "easeOut" as const },
  }),
};

export function AutolavadoServicios() {
  return (
    <section id="servicios" className="py-28 px-4 bg-[#08080b]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p
            className="font-mono text-xs tracking-[0.25em] uppercase mb-3"
            style={{ color: "#38bdf8" }}
          >
            // servicios & detailing
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
              Más que un lavado.
              <br />
              <span style={{ color: "#334155" }}>Ingeniería automotriz.</span>
            </h2>
            <p className="text-sm font-mono max-w-xs text-right" style={{ color: "#475569" }}>
              Procesos técnicos que protegen la inversión de tu vehículo a largo plazo.
            </p>
          </div>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {serviciosPremium.map((s, i) => {
            const Icon = s.icon;
            const badgeColor = badgeColors[s.badge];
            return (
              <motion.div
                key={i}
                custom={i}
                variants={shimmerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="group relative rounded-xl overflow-hidden flex flex-col"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${s.accent}30`;
                  e.currentTarget.style.boxShadow = `0 0 32px ${s.accent}0a`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Shimmer sweep on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-700"
                  style={{
                    background: `linear-gradient(105deg, transparent 40%, ${s.accent}08 50%, transparent 60%)`,
                  }}
                />

                <div className="relative p-6 flex flex-col flex-1">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="p-2.5 rounded-xl"
                      style={{
                        background: `${s.accent}12`,
                        border: `1px solid ${s.accent}22`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: s.accent }} />
                    </div>
                    <span
                      className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full"
                      style={{
                        color: badgeColor,
                        background: `${badgeColor}12`,
                        border: `1px solid ${badgeColor}22`,
                      }}
                    >
                      {s.badge}
                    </span>
                  </div>

                  {/* Tier label */}
                  <p className="font-mono text-[10px] tracking-widest uppercase mb-1" style={{ color: "#475569" }}>
                    {s.tier}
                  </p>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white mb-2 tracking-tight">{s.title}</h3>

                  {/* Description */}
                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "#64748b" }}>
                    {s.description}
                  </p>

                  {/* Process steps */}
                  <div
                    className="rounded-lg p-3 mb-4"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
                  >
                    <p className="font-mono text-[10px] tracking-widest uppercase mb-2" style={{ color: "#334155" }}>
                      Proceso
                    </p>
                    <ol className="flex flex-col gap-1">
                      {s.proceso.map((paso, pi) => (
                        <li key={pi} className="flex items-center gap-2 text-xs" style={{ color: "#94a3b8" }}>
                          <span
                            className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0"
                            style={{ background: `${s.accent}18`, color: s.accent }}
                          >
                            {pi + 1}
                          </span>
                          {paso}
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs" style={{ color: "#334155" }}>
                      Duración estimada
                    </span>
                    <span className="font-mono text-xs font-bold" style={{ color: s.accent }}>
                      {s.duracion}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            background: "rgba(56,189,248,0.05)",
            border: "1px solid rgba(56,189,248,0.15)",
          }}
        >
          <div>
            <p className="font-bold text-white text-base">
              ¿No sabes cuál servicio necesita tu auto?
            </p>
            <p className="text-sm mt-0.5" style={{ color: "#64748b" }}>
              Contáctanos y te asesoramos sin costo. Diagnóstico visual gratuito.
            </p>
          </div>
          <a
            href="https://wa.me/527221234567?text=Hola!%20Necesito%20asesoría%20sobre%20el%20servicio%20para%20mi%20auto"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 font-bold text-sm px-6 py-3 rounded-lg transition-all duration-200"
            style={{ background: "#0ea5e9", color: "#fff" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0284c7")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0ea5e9")}
          >
            Pedir asesoría gratis
          </a>
        </motion.div>
      </div>
    </section>
  );
}
