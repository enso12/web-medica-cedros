"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    pregunta: "¿Cuánto tiempo tarda un lavado completo?",
    respuesta:
      "El lavado Express tarda entre 45–60 minutos. La limpieza interior con vestiduras toma 1–2 horas. Para servicios de detailing como pulido o cera cerámica, reservamos entre 3 y 6 horas para hacer el trabajo correctamente sin prisas. Te avisamos por WhatsApp cuando tu auto está listo.",
  },
  {
    pregunta: "¿La cera cerámica daña la pintura original de mi auto?",
    respuesta:
      "No. Al contrario: la protege. Antes de aplicar cualquier coating, realizamos un descontaminado de pintura y corrección si hay microrayones. El producto cerámico actúa como una segunda capa de protección sobre el barniz de fábrica, repeliendo el agua, polvo y contaminantes durante hasta 2 años.",
  },
  {
    pregunta: "¿Cómo agendo mi cita?",
    respuesta:
      "La forma más rápida es por WhatsApp al número (722) 123-4567. Dinos el tipo de servicio que necesitas, el modelo y año de tu vehículo, y te confirmamos disponibilidad en minutos. También puedes llegar directamente a Calle Cuauhtémoc, Delegación Capultitlán, de lunes a sábado.",
  },
  {
    pregunta: "¿Atienden camionetas, SUVs y autos de lujo?",
    respuesta:
      "Sí. Contamos con equipo y productos específicos para cada tipo de vehículo. Para autos de lujo (BMW, Mercedes, Porsche) o con pintura especial (mate, metálico, candy), usamos productos de pH neutro y técnicas sin contacto en la fase de pre-lavado para evitar cualquier riesgo.",
  },
  {
    pregunta: "¿El lavado de motor puede dañar componentes eléctricos?",
    respuesta:
      "Con las protecciones adecuadas, no. Antes de cualquier lavado de motor protegemos la centralita, sensores, alternador y batería con cubiertas impermeables. Usamos agua a presión controlada y desengrasantes especializados. Es un proceso técnico que hacemos con muchos años de experiencia.",
  },
  {
    pregunta: "¿Cuáles son sus horarios?",
    respuesta:
      "Atendemos de lunes a viernes de 8:00am a 7:00pm y sábados de 8:00am a 4:00pm. Para servicios de detailing extendidos (coating, pulido) recomendamos llegar antes de las 10am para tener suficiente tiempo de trabajo con buena luz natural.",
  },
];

export function AutolavadoFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 px-4 bg-[#08080b]">
      {/* Top separator */}
      <div
        className="h-px mb-0 max-w-3xl mx-auto"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(56,189,248,0.15), transparent)",
        }}
      />

      <div className="max-w-3xl mx-auto pt-0">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p
            className="font-mono text-xs tracking-[0.25em] uppercase mb-3"
            style={{ color: "#38bdf8" }}
          >
            // preguntas frecuentes
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Todo lo que necesitas saber.
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ delay: i * 0.07, duration: 0.45, ease: "easeOut" }}
                className="rounded-xl overflow-hidden"
                style={{
                  background: isOpen
                    ? "rgba(56,189,248,0.04)"
                    : "rgba(255,255,255,0.02)",
                  border: isOpen
                    ? "1px solid rgba(56,189,248,0.2)"
                    : "1px solid rgba(255,255,255,0.06)",
                  transition: "background 0.3s, border-color 0.3s",
                }}
              >
                {/* Trigger */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span
                    className="font-semibold text-sm leading-snug"
                    style={{ color: isOpen ? "#ffffff" : "#e2e8f0" }}
                  >
                    {faq.pregunta}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown
                      className="w-4 h-4"
                      style={{ color: isOpen ? "#38bdf8" : "#475569" }}
                    />
                  </motion.div>
                </button>

                {/* Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <p
                        className="px-5 pb-5 text-sm leading-relaxed"
                        style={{ color: "#94a3b8" }}
                      >
                        {faq.respuesta}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center font-mono text-xs mt-8"
          style={{ color: "#1e293b" }}
        >
          ¿Más preguntas? Escríbenos al{" "}
          <a
            href="https://wa.me/527221234567"
            className="transition-colors"
            style={{ color: "#38bdf8" }}
          >
            (722) 123-4567
          </a>{" "}
          — respondemos en menos de 5 minutos.
        </motion.p>
      </div>
    </section>
  );
}
