"use client";

import { motion } from "framer-motion";
import { Smile, Layers, Sparkles, Heart, ArrowRight } from "lucide-react";

const servicios = [
  {
    icon: Smile,
    title: "Ortodoncia",
    subtitle: "Alineación invisible y metálica",
    description:
      "Brackets estéticos, alineadores Invisalign® y ortodoncia lingual. Planificación digital 3D para resultados predecibles desde la primera consulta.",
    highlight: "Simulación digital gratuita",
    color: "#1565C0",
    bg: "#E3F2FD",
  },
  {
    icon: Layers,
    title: "Implantes Dentales",
    subtitle: "Titanio de grado médico",
    description:
      "Implantes unitarios, carga inmediata y All-on-4. Cirugía guiada por computadora con tomografía 3D para máxima precisión y mínima invasión.",
    highlight: "Garantía de 5 años",
    color: "#0277BD",
    bg: "#E1F5FE",
  },
  {
    icon: Sparkles,
    title: "Blanqueamiento",
    subtitle: "Resultados desde la primera sesión",
    description:
      "Blanqueamiento clínico con láser, férulas personalizadas para casa y tratamientos combinados. Hasta 8 tonos más claro de forma segura y sin sensibilidad.",
    highlight: "Proceso sin dolor",
    color: "#0288D1",
    bg: "#E3F2FD",
  },
  {
    icon: Heart,
    title: "Odontología Pediátrica",
    subtitle: "Para niños desde los 2 años",
    description:
      "Ambiente lúdico y libre de estrés. Selladores de fisuras, fluorización preventiva, pulpotomías y ortodoncia interceptiva. Tu hijo siempre en buenas manos.",
    highlight: "Consulta de bienvenida gratis",
    color: "#1565C0",
    bg: "#E8F5E9",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: "easeOut" as const },
  }),
};

export function DentalServicios() {
  return (
    <section
      id="servicios"
      className="py-28 px-4"
      style={{ background: "#f8fbff" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4 px-3 py-1 rounded-full"
            style={{ background: "#E3F2FD", color: "#1565C0" }}
          >
            Nuestros Servicios
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ color: "#0d1b2a" }}
          >
            Especialidades clínicas
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#546e7a" }}>
            Cada tratamiento es planificado con tecnología de imagen digital y
            ejecutado por especialistas certificados.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {servicios.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="group relative rounded-2xl p-7 transition-all duration-300 cursor-pointer"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(21,101,192,0.08)",
                  boxShadow: "0 1px 4px rgba(21,101,192,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(21,101,192,0.22)";
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(21,101,192,0.1)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(21,101,192,0.08)";
                  e.currentTarget.style.boxShadow = "0 1px 4px rgba(21,101,192,0.04)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ background: s.bg }}
                  >
                    <Icon size={26} style={{ color: s.color }} strokeWidth={1.7} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-medium mb-0.5 uppercase tracking-wider" style={{ color: s.color }}>
                      {s.subtitle}
                    </p>
                    <h3 className="text-lg font-bold mb-2" style={{ color: "#0d1b2a" }}>
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "#546e7a" }}>
                      {s.description}
                    </p>

                    {/* Highlight pill + CTA */}
                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <span
                        className="text-[11px] font-semibold px-3 py-1 rounded-full"
                        style={{ background: s.bg, color: s.color }}
                      >
                        ✓ {s.highlight}
                      </span>
                      <a
                        href="#cita"
                        className="flex items-center gap-1 text-xs font-medium transition-colors duration-200 group-hover:gap-2"
                        style={{ color: s.color }}
                      >
                        Agendar consulta
                        <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
