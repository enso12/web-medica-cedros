"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";

const planes = [
  {
    nombre: "Básico",
    precio: 499,
    periodo: "mes",
    descripcion: "Para quien empieza su journey fitness.",
    features: [
      "Acceso a sala de pesas",
      "Zona cardiovascular",
      "Casillero incluido",
      "Evaluación física inicial",
      "Horario: 6am – 10pm",
    ],
    excluded: ["Clases grupales", "Nutrición", "Acceso 24/7"],
    cta: "Seleccionar",
    accent: "#64748b",
    highlighted: false,
  },
  {
    nombre: "Pro",
    precio: 749,
    periodo: "mes",
    descripcion: "El favorito de nuestros miembros activos.",
    badge: "Más popular",
    features: [
      "Todo lo de Básico",
      "Clases grupales ilimitadas",
      "CrossFit & HIIT",
      "1 consulta nutricional/mes",
      "Acceso 24/7 con app",
      "Tóalla y locker premium",
    ],
    excluded: ["Nutrición semanal"],
    cta: "Empieza Gratis 7 días",
    accent: "#a3e635",
    highlighted: true,
  },
  {
    nombre: "Elite",
    precio: 1099,
    periodo: "mes",
    descripcion: "Para atletas que no negocian con sus resultados.",
    features: [
      "Todo lo de Pro",
      "Nutrición personalizada semanal",
      "Entrenador personal 2x/semana",
      "Análisis de bioimpedancia mensual",
      "Suplementos básicos incluidos",
      "Acceso a zona de recuperación",
      "Prioridad en clases especiales",
    ],
    excluded: [],
    cta: "Contactar asesor",
    accent: "#f97316",
    highlighted: false,
  },
];

export function GymPricing() {
  return (
    <section id="precios" className="py-28 px-4 bg-[#060606]">
      <div
        className="absolute left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(163,230,53,0.15), transparent)",
        }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p
            className="font-mono text-xs tracking-[0.25em] uppercase mb-3"
            style={{ color: "#a3e635" }}
          >
            // precios
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-3">
            Membresías sin letra pequeña.
          </h2>
          <p className="font-mono text-sm" style={{ color: "#64748b" }}>
            Cancela cuando quieras. Sin contratos. Sin excusas.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          {planes.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.55, ease: "easeOut" }}
              className="relative rounded-2xl p-6 flex flex-col"
              style={{
                background: plan.highlighted
                  ? "rgba(163,230,53,0.06)"
                  : "rgba(255,255,255,0.025)",
                border: plan.highlighted
                  ? "1px solid rgba(163,230,53,0.3)"
                  : "1px solid rgba(255,255,255,0.07)",
                boxShadow: plan.highlighted
                  ? "0 0 40px rgba(163,230,53,0.08)"
                  : "none",
              }}
            >
              {/* Badge */}
              {plan.badge && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-black uppercase tracking-widest px-4 py-1 rounded-full text-black"
                  style={{ background: "#a3e635" }}
                >
                  <Zap className="w-3 h-3 inline mr-1" />
                  {plan.badge}
                </div>
              )}

              {/* Plan name */}
              <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: plan.accent }}>
                {plan.nombre}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-black text-white">
                  ${plan.precio}
                </span>
                <span className="font-mono text-sm" style={{ color: "#64748b" }}>
                  /{plan.periodo}
                </span>
              </div>

              <p className="text-sm mb-6" style={{ color: "#64748b" }}>
                {plan.descripcion}
              </p>

              {/* Features */}
              <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-2 text-sm text-white">
                    <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: plan.accent }} />
                    {f}
                  </li>
                ))}
                {plan.excluded.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-2 text-sm" style={{ color: "#374151" }}>
                    <span className="w-4 h-4 mt-0.5 flex-shrink-0 text-center leading-none">–</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="https://wa.me/527221234567?text=Hola!%20Me%20interesa%20la%20membresía"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-lg font-bold text-sm text-center transition-all duration-200 block"
                style={
                  plan.highlighted
                    ? { background: "#a3e635", color: "#000" }
                    : {
                        background: "transparent",
                        color: "#94a3b8",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }
                }
                onMouseEnter={(e) => {
                  if (plan.highlighted) {
                    e.currentTarget.style.background = "#84cc16";
                  } else {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
                    e.currentTarget.style.color = "#ffffff";
                  }
                }}
                onMouseLeave={(e) => {
                  if (plan.highlighted) {
                    e.currentTarget.style.background = "#a3e635";
                  } else {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.color = "#94a3b8";
                  }
                }}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center font-mono text-xs mt-8"
          style={{ color: "#374151" }}
        >
          * Precios en MXN. IVA incluido. Membresía mensual renovable. Cancela en cualquier momento.
        </motion.p>
      </div>
    </section>
  );
}
