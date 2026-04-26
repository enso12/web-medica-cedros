"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, AtSign } from "lucide-react";

const hours = [
  { day: "Lunes – Domingo", time: "7:00 – 15:00" },
  { day: "Sábados y domingos", time: "Desayuno especial · 7:00 – 16:00" },
  { day: "Días festivos", time: "Abiertos (verifica en WhatsApp)" },
];

export function BuhoContacto() {
  return (
    <section
      id="contacto"
      className="py-28 px-4"
      style={{ background: "#f5efe6" }}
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
          <p className="text-xs tracking-[0.35em] uppercase font-medium mb-4" style={{ color: "#b5451b" }}>
            Cómo Llegar
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif", color: "#2c1810" }}
          >
            Visítanos en Capultitlán
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10" style={{ background: "rgba(44,24,16,0.15)" }} />
            <span style={{ color: "#b5451b" }}>✦</span>
            <span className="h-px w-10" style={{ background: "rgba(44,24,16,0.15)" }} />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(44,24,16,0.1)", boxShadow: "0 4px 24px rgba(44,24,16,0.06)" }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.5!2d-99.7052!3d19.2651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd87e0!2sCalle+Morelos+121%2C+Capultitl%C3%A1n%2C+Toluca!5e0!3m2!1ses!2smx!4v1700000000000"
              width="100%"
              height="360"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="El Búho Restaurante — Calle Morelos 121, Capultitlán"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            {/* Contact cards */}
            {[
              {
                icon: MapPin,
                label: "Dirección",
                value: "Calle Morelos 121",
                sub: "Delegación Capultitlán, Toluca, Edo. Méx.",
                href: "https://maps.google.com/?q=Calle+Morelos+121+Capultitl%C3%A1n+Toluca",
              },
              {
                icon: Phone,
                label: "WhatsApp y Reservaciones",
                value: "+52 722 123 4567",
                sub: "Respondemos de 7:00 a 15:00",
                href: "https://wa.me/527221234567?text=Hola!%20Quisiera%20una%20mesa%20en%20El%20B%C3%BAho",
              },
              {
                icon: AtSign,
                label: "Redes Sociales",
                value: "@elbuho_capultitlan",
                sub: "Fotos del día, especiales y más",
                href: "https://instagram.com",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 p-5 rounded-xl transition-all duration-300"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(44,24,16,0.07)",
                    boxShadow: "0 1px 4px rgba(44,24,16,0.04)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(181,69,27,0.3)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(181,69,27,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(44,24,16,0.07)";
                    e.currentTarget.style.boxShadow = "0 1px 4px rgba(44,24,16,0.04)";
                  }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(181,69,27,0.1)" }}
                  >
                    <Icon size={18} style={{ color: "#b5451b" }} />
                  </div>
                  <div>
                    <p className="text-xs font-medium mb-0.5" style={{ color: "#b5451b" }}>{item.label}</p>
                    <p
                      className="text-sm font-semibold"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif", color: "#2c1810" }}
                    >
                      {item.value}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "#a08070" }}>{item.sub}</p>
                  </div>
                </a>
              );
            })}

            {/* Hours card */}
            <div
              className="rounded-xl p-5"
              style={{ background: "#ffffff", border: "1px solid rgba(44,24,16,0.07)", boxShadow: "0 1px 4px rgba(44,24,16,0.04)" }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(181,69,27,0.1)" }}
                >
                  <Clock size={18} style={{ color: "#b5451b" }} />
                </div>
                <p
                  className="text-sm font-semibold"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif", color: "#2c1810" }}
                >
                  Horario
                </p>
              </div>
              {hours.map((h) => (
                <div key={h.day} className="flex items-start justify-between py-2 gap-3" style={{ borderTop: "1px solid rgba(44,24,16,0.06)" }}>
                  <span className="text-xs" style={{ color: "#8b6f5e" }}>{h.day}</span>
                  <span className="text-xs font-medium text-right" style={{ color: "#2c1810" }}>{h.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
