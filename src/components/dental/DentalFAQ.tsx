"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "¿Cuánto cuesta una consulta de primera vez?",
    a: "La primera consulta de diagnóstico es sin costo. Incluye exploración clínica completa, orientación de tratamiento y un presupuesto detallado sin compromiso. Solo te pedimos que confirmes tu cita con al menos 2 horas de anticipación.",
  },
  {
    q: "¿Los implantes dentales son dolorosos?",
    a: "El procedimiento se realiza bajo anestesia local, por lo que no sentirás dolor durante la cirugía. Después puede haber molestia leve los primeros 2-3 días, manejable con analgésicos. La mayoría de pacientes retoma su actividad normal al día siguiente.",
  },
  {
    q: "¿A partir de qué edad pueden atender a mi hijo?",
    a: "Recibimos niños desde los 2 años para su primera visita de acostumbramiento. La revisión preventiva formal se recomienda desde los 3 años. Nuestro consultorio pediátrico tiene un ambiente lúdico diseñado para que los niños vivan la dentista como una experiencia positiva.",
  },
  {
    q: "¿Cuánto dura el tratamiento de ortodoncia?",
    a: "El tiempo varía según la complejidad de cada caso. Los tratamientos convencionales duran entre 18 y 24 meses. Con alineadores invisibles, casos moderados pueden resolverse en 8 a 14 meses. Al finalizar tu diagnóstico digital te daremos una estimación personalizada.",
  },
  {
    q: "¿Tienen planes de pago o financiamiento?",
    a: "Sí. Ofrecemos planes de financiamiento a 3, 6 y 12 meses sin intereses con tarjeta de crédito participante. También aceptamos efectivo, transferencia y pagos quincenales para tratamientos de ortodoncia o implantes. Pregunta por las opciones disponibles en tu consulta.",
  },
  {
    q: "¿Cómo protegen mi expediente clínico digital?",
    a: "Tu expediente se almacena cifrado en servidores con acceso restringido por contraseña y factor doble de autenticación. Solo tu médico tratante y personal autorizado pueden consultarlo. Cumplimos con la Ley Federal de Protección de Datos Personales (LFPDPPP) en México.",
  },
];

export function DentalFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-28 px-4"
      style={{ background: "#f8fbff" }}
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4 px-3 py-1 rounded-full"
            style={{ background: "#E3F2FD", color: "#1565C0" }}
          >
            Preguntas Frecuentes
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ color: "#0d1b2a" }}
          >
            Resolvemos tus dudas
          </h2>
          <p className="text-base" style={{ color: "#546e7a" }}>
            Las preguntas que más nos hacen, respondidas con transparencia.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
              className="rounded-xl overflow-hidden"
              style={{
                border: open === i ? "1px solid rgba(21,101,192,0.25)" : "1px solid rgba(21,101,192,0.1)",
                background: "#ffffff",
                boxShadow: open === i ? "0 4px 20px rgba(21,101,192,0.07)" : "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span
                  className="text-sm font-semibold leading-snug flex-1"
                  style={{ color: open === i ? "#1565C0" : "#0d1b2a" }}
                >
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown size={16} style={{ color: open === i ? "#1565C0" : "#90A4AE" }} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <p
                      className="px-6 pb-5 text-sm leading-relaxed"
                      style={{ color: "#546e7a" }}
                    >
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-sm mb-4" style={{ color: "#78909c" }}>
            ¿Tienes otra pregunta?
          </p>
          <a
            href="https://wa.me/527221234567?text=Hola!%20Tengo%20una%20pregunta%20sobre%20la%20Cl%C3%ADnica%20Dental%20Metepec"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-xl transition-all duration-200"
            style={{
              background: "#E3F2FD",
              color: "#1565C0",
              border: "1px solid rgba(21,101,192,0.2)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#BBDEFB")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#E3F2FD")}
          >
            Escríbenos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
