"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

const horarios = [
  { dia: "Lunes – Viernes", hora: "8:00am – 7:00pm" },
  { dia: "Sábado", hora: "8:00am – 4:00pm" },
  { dia: "Domingo", hora: "Cerrado" },
];

export function AutolavadoContacto() {
  return (
    <section id="contacto" className="py-28 px-4 bg-[#08080b]">
      {/* Separator */}
      <div
        className="h-px mb-0 max-w-6xl mx-auto"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(56,189,248,0.2), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto pt-0">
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
            // agenda & ubicación
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Encuéntranos en Capultitlán.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(56,189,248,0.15)",
              minHeight: "340px",
            }}
          >
            <iframe
              title="Autolavado Marco — Capultitlán, Toluca"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.087!2d-99.703!3d19.233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd8a3c3c3c3c3c%3A0x0!2sDelegaci%C3%B3n+Capultitl%C3%A1n%2C+Toluca!5e0!3m2!1ses!2smx!4v1"
              width="100%"
              height="100%"
              style={{ minHeight: "340px", border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-4"
          >
            {/* Address */}
            <div
              className="rounded-xl p-5"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="p-2 rounded-lg flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.2)" }}
                >
                  <MapPin className="w-4 h-4" style={{ color: "#38bdf8" }} />
                </div>
                <div>
                  <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: "#38bdf8" }}>
                    Dirección
                  </p>
                  <p className="text-sm text-white font-semibold">
                    Calle Cuauhtémoc s/n
                  </p>
                  <p className="text-sm" style={{ color: "#64748b" }}>
                    Delegación Capultitlán, Toluca de Lerdo
                    <br />
                    Estado de México, C.P. 50260
                  </p>
                  <a
                    href="https://maps.google.com/?q=Capultitlan+Toluca+Mexico"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs mt-2 transition-colors hover:text-white"
                    style={{ color: "#38bdf8" }}
                  >
                    Abrir en Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Horarios */}
            <div
              className="rounded-xl p-5"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4" style={{ color: "#38bdf8" }} />
                <p className="font-mono text-xs tracking-widest uppercase" style={{ color: "#38bdf8" }}>
                  Horarios
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {horarios.map((h, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center text-sm py-1.5 border-b last:border-b-0"
                    style={{ borderColor: "rgba(255,255,255,0.04)" }}
                  >
                    <span style={{ color: "#94a3b8" }}>{h.dia}</span>
                    <span
                      className="font-mono text-xs"
                      style={{ color: h.hora === "Cerrado" ? "#475569" : "#ffffff" }}
                    >
                      {h.hora}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact CTAs */}
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/527221234567?text=Hola!%20Quiero%20agendar%20un%20servicio%20en%20Autolavado%20Marco"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-sm transition-all duration-200"
                style={{ background: "#25D366", color: "#fff" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#16a34a")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#25D366")}
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                Agendar por WhatsApp
              </a>
              <a
                href="tel:+527221234567"
                className="flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-sm transition-all duration-200 border"
                style={{
                  color: "#38bdf8",
                  borderColor: "rgba(56,189,248,0.25)",
                  background: "rgba(56,189,248,0.05)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(56,189,248,0.1)";
                  e.currentTarget.style.borderColor = "rgba(56,189,248,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(56,189,248,0.05)";
                  e.currentTarget.style.borderColor = "rgba(56,189,248,0.25)";
                }}
              >
                <Phone className="w-4 h-4" />
                (722) 123-4567
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
