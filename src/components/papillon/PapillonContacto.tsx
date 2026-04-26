"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, AtSign, Share2 } from "lucide-react";

const hours = [
  { day: "Lunes – Viernes", time: "8:00 – 21:00" },
  { day: "Sábado", time: "9:00 – 22:00" },
  { day: "Domingo", time: "10:00 – 20:00" },
];

const contactItems = [
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Paseo Colón, Centro",
    sub: "Toluca de Lerdo, Edo. Méx.",
    href: "https://maps.google.com/?q=Paseo+Col%C3%B3n+Centro+Toluca",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+52 722 123 4567",
    sub: "Reservaciones y pedidos",
    href: "https://wa.me/527221234567?text=Hola!%20Quisiera%20hacer%20una%20reservaci%C3%B3n%20en%20Papillon",
  },
];

export function PapillonContacto() {
  return (
    <section
      id="contacto"
      className="py-28 px-4"
      style={{ background: "#faf7f2" }}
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
          <p
            className="text-xs tracking-[0.35em] uppercase font-medium mb-4"
            style={{ color: "#b8955a" }}
          >
            Nous Trouver
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "#1a1207",
            }}
          >
            Encuéntranos
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10" style={{ background: "rgba(26,18,7,0.15)" }} />
            <span className="text-base" style={{ color: "#b8955a" }}>✦</span>
            <span className="h-px w-10" style={{ background: "rgba(26,18,7,0.15)" }} />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(26,18,7,0.1)",
              boxShadow: "0 4px 24px rgba(26,18,7,0.06)",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.5!2d-99.6558!3d19.2926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd8a9b2a5e5555%3A0x0!2sPaseo+Col%C3%B3n%2C+Centro%2C+Toluca+de+Lerdo%2C+M%C3%A9x.!5e0!3m2!1ses!2smx!4v1700000000000"
              width="100%"
              height="360"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Papillon Bistro — Paseo Colón, Toluca"
            />
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-8"
          >
            {/* Contact items */}
            <div className="flex flex-col gap-4">
              {contactItems.map((item) => {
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
                      border: "1px solid rgba(26,18,7,0.07)",
                      boxShadow: "0 1px 4px rgba(26,18,7,0.04)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(184,149,90,0.35)";
                      e.currentTarget.style.boxShadow = "0 4px 20px rgba(184,149,90,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(26,18,7,0.07)";
                      e.currentTarget.style.boxShadow = "0 1px 4px rgba(26,18,7,0.04)";
                    }}
                  >
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center mt-0.5"
                      style={{ background: "rgba(184,149,90,0.1)" }}
                    >
                      <Icon className="w-4.5 h-4.5" style={{ color: "#b8955a" }} size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-medium mb-0.5" style={{ color: "#b8955a" }}>
                        {item.label}
                      </p>
                      <p
                        className="text-sm font-semibold"
                        style={{
                          fontFamily: "var(--font-playfair), Georgia, serif",
                          color: "#1a1207",
                        }}
                      >
                        {item.value}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "#9a8878" }}>
                        {item.sub}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Hours */}
            <div
              className="rounded-xl p-5"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(26,18,7,0.07)",
                boxShadow: "0 1px 4px rgba(26,18,7,0.04)",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(184,149,90,0.1)" }}
                >
                  <Clock size={18} style={{ color: "#b8955a" }} />
                </div>
                <p
                  className="text-sm font-semibold"
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    color: "#1a1207",
                  }}
                >
                  Horario de atención
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                {hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: "#6b6457" }}>
                      {h.day}
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: "#1a1207" }}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs px-4 py-2.5 rounded-lg transition-all duration-200"
                style={{
                  background: "rgba(26,18,7,0.05)",
                  color: "#6b6457",
                  border: "1px solid rgba(26,18,7,0.06)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#b8955a";
                  e.currentTarget.style.borderColor = "rgba(184,149,90,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#6b6457";
                  e.currentTarget.style.borderColor = "rgba(26,18,7,0.06)";
                }}
              >
                <AtSign size={14} />
                @papillon_toluca
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs px-4 py-2.5 rounded-lg transition-all duration-200"
                style={{
                  background: "rgba(26,18,7,0.05)",
                  color: "#6b6457",
                  border: "1px solid rgba(26,18,7,0.06)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#b8955a";
                  e.currentTarget.style.borderColor = "rgba(184,149,90,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#6b6457";
                  e.currentTarget.style.borderColor = "rgba(26,18,7,0.06)";
                }}
              >
                <Share2 size={14} />
                Papillon Bistro
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
