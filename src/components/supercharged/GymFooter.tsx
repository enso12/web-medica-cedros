"use client";

import { motion } from "framer-motion";
import { Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";

const horarios = [
  { dia: "Lunes – Viernes", hora: "5:00am – 11:00pm" },
  { dia: "Sábado", hora: "6:00am – 9:00pm" },
  { dia: "Domingo", hora: "8:00am – 4:00pm" },
];

export function GymFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060606] pt-20 pb-8 px-4">
      {/* Top separator */}
      <div
        className="h-px mb-16 max-w-6xl mx-auto"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(163,230,53,0.25), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="font-black text-white text-2xl tracking-tight mb-2">
              SUPERCHARGED
              <span style={{ color: "#a3e635" }}>.</span>
            </p>
            <p className="font-mono text-xs mb-4" style={{ color: "#4a5568" }}>
              FITNESS CENTER — TOLUCA
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
              El gym más completo de Toluca. Comprometidos con tu rendimiento,
              tu salud y tus resultados desde 2018.
            </p>
          </div>

          {/* Horarios */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "#a3e635" }}>
              Horarios
            </p>
            <div className="flex flex-col gap-2">
              {horarios.map((h, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#4a5568" }} />
                  <span className="text-sm" style={{ color: "#64748b" }}>
                    <span className="text-white">{h.dia}</span> · {h.hora}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "#a3e635" }}>
              Contacto
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/527221234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors duration-200 hover:text-white"
                style={{ color: "#64748b" }}
              >
                <Phone className="w-3.5 h-3.5" />
                (722) 123-4567
              </a>
              <div
                className="flex items-start gap-2 text-sm"
                style={{ color: "#64748b" }}
              >
                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span>
                  Blvd. Toluca Poniente 134,
                  <br />
                  Toluca de Lerdo, Méx.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Audit badge — marca personal */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{
            background: "rgba(34,211,238,0.04)",
            border: "1px solid rgba(34,211,238,0.12)",
          }}
        >
          <div
            className="p-2.5 rounded-lg flex-shrink-0"
            style={{
              background: "rgba(34,211,238,0.1)",
              border: "1px solid rgba(34,211,238,0.2)",
            }}
          >
            <ShieldCheck className="w-5 h-5" style={{ color: "#22d3ee" }} />
          </div>
          <div className="flex-1">
            <p className="font-mono text-xs tracking-widest uppercase mb-0.5" style={{ color: "#22d3ee" }}>
              Auditoría de Seguridad Web
            </p>
            <p className="text-sm" style={{ color: "#64748b" }}>
              Este sitio fue construido con prácticas de seguridad aplicadas: headers CSP, HTTPS forzado, sin
              datos sensibles en cliente y código auditado. Desarrollado por{" "}
              <Link
                href="/"
                className="font-mono font-bold transition-colors duration-200 hover:text-white"
                style={{ color: "#22d3ee" }}
              >
                ERICK OMG
              </Link>{" "}
              — Ingeniería de Software & Ciberseguridad.
            </p>
          </div>
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-1.5 font-mono text-xs transition-colors duration-200 hover:text-white"
            style={{ color: "#22d3ee" }}
          >
            Ver portafolio
            <ExternalLink className="w-3 h-3" />
          </Link>
        </motion.div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <p className="font-mono text-xs" style={{ color: "#374151" }}>
            © {year} Supercharged Fitness Center. Todos los derechos reservados.
          </p>
          <p className="font-mono text-xs" style={{ color: "#374151" }}>
            Diseñado & desarrollado por{" "}
            <Link href="/" className="hover:text-white transition-colors" style={{ color: "#4a5568" }}>
              ERICK OMG
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
