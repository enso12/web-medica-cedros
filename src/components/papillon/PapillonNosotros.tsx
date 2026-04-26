"use client";

import { motion } from "framer-motion";

const milestones = [
  { year: "2009", label: "Apertura", desc: "Nacemos en el corazón de Toluca con una visión: crepas artesanales de calidad francesa." },
  { year: "2014", label: "Café de especialidad", desc: "Integramos los primeros granos de origen único, comenzando nuestra línea de café artesanal." },
  { year: "2019", label: "10 años", desc: "Celebramos una década de tradición expandiendo nuestra repostería y menú de temporada." },
  { year: "2024", label: "15 años", desc: "Seguimos siendo el bistro de referencia en Toluca, con más de 40 variedades de crepas." },
];

export function PapillonNosotros() {
  return (
    <section
      id="nosotros"
      className="py-28 px-4"
      style={{ background: "#faf7f2" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="text-xs tracking-[0.35em] uppercase font-medium mb-4"
              style={{ color: "#b8955a" }}
            >
              Notre Histoire
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                color: "#1a1207",
              }}
            >
              15 años de
              <br />
              <span style={{ color: "#b8955a" }}>pasión francesa</span>
            </h2>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "#6b6457" }}>
              Papillon nació del sueño de traer la auténtica crepa bretona a las calles de Toluca.
              Desde nuestra apertura en 2009, cada masa es preparada con harina de trigo sarraceno
              importada y técnicas heredadas de la tradición culinaria francesa.
            </p>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "#6b6457" }}>
              Con el tiempo, agregamos un programa de café de especialidad de origen mexicano —
              Oaxaca, Chiapas y Veracruz — y una línea de repostería fina elaborada diariamente.
              Hoy somos un referente gastronómico en el centro de Toluca.
            </p>

            {/* Ornament */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8" style={{ background: "#b8955a" }} />
              <span className="text-sm italic" style={{ color: "#b8955a", fontFamily: "Georgia, serif" }}>
                Fait avec amour depuis 2009
              </span>
            </div>
          </motion.div>

          {/* Right: Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            {/* Vertical line */}
            <div
              className="absolute left-[2.25rem] top-3 bottom-3 w-px"
              style={{ background: "rgba(184,149,90,0.2)" }}
            />

            <div className="flex flex-col gap-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex gap-5"
                >
                  {/* Node */}
                  <div className="relative flex-shrink-0 w-9 flex flex-col items-center">
                    <div
                      className="w-3 h-3 rounded-full border-2 mt-1 relative z-10"
                      style={{
                        borderColor: "#b8955a",
                        background: "#faf7f2",
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="pb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-sm font-bold"
                        style={{
                          fontFamily: "var(--font-playfair), Georgia, serif",
                          color: "#b8955a",
                        }}
                      >
                        {m.year}
                      </span>
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(184,149,90,0.1)",
                          color: "#b8955a",
                          border: "1px solid rgba(184,149,90,0.2)",
                        }}
                      >
                        {m.label}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "#6b6457" }}>
                      {m.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
