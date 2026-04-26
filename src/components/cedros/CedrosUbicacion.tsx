"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, AlertCircle } from "lucide-react";

const horarios = [
  { label: "Lunes – Viernes", hora: "8:00 – 20:00" },
  { label: "Sábado", hora: "9:00 – 15:00" },
  { label: "Urgencias", hora: "24 horas · 7 días" },
];

export function CedrosUbicacion() {
  return (
    <section
      id="ubicacion"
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
            Ubicación y Horarios
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            style={{ color: "#0f172a" }}
          >
            Encuéntranos en
            <span style={{ color: "#0369a1" }}> Ocho Cedros</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(3,105,161,0.1)",
              boxShadow: "0 4px 24px rgba(3,105,161,0.06)",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.5!2d-99.6700!3d19.2800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd8a!2sCalle+Eduardo+Gonz%C3%A1lez+y+Pichardo+1910-2B%2C+Colonia+Ocho+Cedros%2C+Toluca!5e0!3m2!1ses!2smx!4v1700000000000"
              width="100%"
              height="380"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clínica Los Cedros — Calle Eduardo González y Pichardo 1910-2B, Col. Ocho Cedros, Toluca"
            />
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            {/* Address */}
            <a
              href="https://maps.google.com/?q=Calle+Eduardo+Gonz%C3%A1lez+y+Pichardo+1910-2B+Ocho+Cedros+Toluca"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 p-5 rounded-2xl transition-all duration-300"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(3,105,161,0.08)",
                boxShadow: "0 1px 6px rgba(15,23,42,0.04)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(3,105,161,0.25)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(3,105,161,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(3,105,161,0.08)";
                e.currentTarget.style.boxShadow = "0 1px 6px rgba(15,23,42,0.04)";
              }}
            >
              <div
                className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "#EFF6FF" }}
              >
                <MapPin size={20} style={{ color: "#0369a1" }} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider mb-0.5" style={{ color: "#0369a1" }}>
                  Dirección
                </p>
                <p className="text-sm font-bold" style={{ color: "#0f172a" }}>
                  Calle Eduardo González y Pichardo 1910-2B
                </p>
                <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>
                  Col. Ocho Cedros, Toluca, Estado de México
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+527221234567"
              className="group flex items-start gap-4 p-5 rounded-2xl transition-all duration-300"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(3,105,161,0.08)",
                boxShadow: "0 1px 6px rgba(15,23,42,0.04)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(5,150,105,0.3)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(5,150,105,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(3,105,161,0.08)";
                e.currentTarget.style.boxShadow = "0 1px 6px rgba(15,23,42,0.04)";
              }}
            >
              <div
                className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "#F0FDF4" }}
              >
                <Phone size={20} style={{ color: "#059669" }} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider mb-0.5" style={{ color: "#059669" }}>
                  Teléfono y Urgencias
                </p>
                <p className="text-sm font-bold" style={{ color: "#0f172a" }}>
                  +52 722 123 4567
                </p>
                <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>
                  Disponible las 24 horas para urgencias
                </p>
              </div>
            </a>

            {/* Hours */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(3,105,161,0.08)",
                boxShadow: "0 1px 6px rgba(15,23,42,0.04)",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "#EFF6FF" }}
                >
                  <Clock size={20} style={{ color: "#0369a1" }} />
                </div>
                <p className="text-sm font-bold" style={{ color: "#0f172a" }}>
                  Horario de Atención
                </p>
              </div>
              {horarios.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center justify-between py-2.5"
                  style={{ borderTop: "1px solid rgba(3,105,161,0.07)" }}
                >
                  <span className="text-sm" style={{ color: "#475569" }}>{h.label}</span>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: h.label === "Urgencias" ? "#dc2626" : "#0f172a" }}
                  >
                    {h.hora}
                  </span>
                </div>
              ))}
            </div>

            {/* Urgencias callout */}
            <div
              className="flex items-start gap-3 p-4 rounded-2xl"
              style={{
                background: "#FEF2F2",
                border: "1px solid rgba(220,38,38,0.15)",
              }}
            >
              <AlertCircle size={18} style={{ color: "#dc2626", flexShrink: 0, marginTop: 1 }} />
              <div>
                <p className="text-sm font-bold mb-0.5" style={{ color: "#991b1b" }}>
                  ¿Es una emergencia?
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "#b91c1c" }}>
                  Llama directamente o acude a nuestra clínica. Contamos con
                  médico disponible las 24 horas del día.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
