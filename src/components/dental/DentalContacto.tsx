"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

export function DentalContacto() {
  return (
    <section
      id="contacto"
      className="py-28 px-4"
      style={{ background: "#ffffff" }}
    >
      <div className="max-w-6xl mx-auto">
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
            Ubicación
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            style={{ color: "#0d1b2a" }}
          >
            Encuéntranos en Metepec
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(21,101,192,0.1)",
              boxShadow: "0 4px 24px rgba(21,101,192,0.06)",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.2!2d-99.5961!3d19.2565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd8a!2sMetepec%2C+Estado+de+M%C3%A9xico!5e0!3m2!1ses!2smx!4v1700000000000"
              width="100%"
              height="360"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clínica Dental Metepec — Ubicación"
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
            {[
              {
                icon: MapPin,
                label: "Dirección",
                value: "Av. Tecnológico s/n, Zona Médica",
                sub: "Metepec, Estado de México, C.P. 52140",
                href: "https://maps.google.com/?q=Metepec+Estado+de+Mexico",
              },
              {
                icon: Phone,
                label: "WhatsApp y Citas",
                value: "+52 722 123 4567",
                sub: "Urgencias dentales 24 horas",
                href: "https://wa.me/527221234567",
              },
              {
                icon: Clock,
                label: "Horario",
                value: "Lun–Vie 9:00–20:00 · Sáb 9:00–15:00",
                sub: "Urgencias disponibles los 7 días",
                href: null,
              },
            ].map((item) => {
              const Icon = item.icon;
              const content = (
                <div
                  className="flex items-start gap-4 p-5 rounded-xl transition-all duration-300"
                  style={{
                    background: "#f8fbff",
                    border: "1px solid rgba(21,101,192,0.08)",
                  }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "#E3F2FD" }}
                  >
                    <Icon size={18} style={{ color: "#1565C0" }} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: "#1565C0" }}>
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold" style={{ color: "#0d1b2a" }}>{item.value}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#90A4AE" }}>{item.sub}</p>
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                  onMouseEnter={(e) => {
                    const card = e.currentTarget.querySelector("div") as HTMLDivElement;
                    if (card) { card.style.borderColor = "rgba(21,101,192,0.25)"; card.style.boxShadow = "0 4px 16px rgba(21,101,192,0.09)"; }
                  }}
                  onMouseLeave={(e) => {
                    const card = e.currentTarget.querySelector("div") as HTMLDivElement;
                    if (card) { card.style.borderColor = "rgba(21,101,192,0.08)"; card.style.boxShadow = "none"; }
                  }}
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
