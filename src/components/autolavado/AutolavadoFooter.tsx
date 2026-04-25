"use client";

import { motion } from "framer-motion";
import { ExternalLink, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function AutolavadoFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#08080b] pt-16 pb-8 px-4">
      {/* Top separator */}
      <div
        className="h-px mb-14 max-w-6xl mx-auto"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(56,189,248,0.25), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-baseline gap-1 mb-2">
              <p className="font-black text-white text-xl tracking-tight">
                AUTOLAVADO
              </p>
              <span className="font-black text-xl" style={{ color: "#38bdf8" }}>
                MARCO
              </span>
            </div>
            <p className="font-mono text-xs mb-4" style={{ color: "#334155" }}>
              DETAILING PROFESIONAL · CAPULTITLÁN
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "#475569" }}>
              Más de 8 años cuidando los autos de Capultitlán y sus alrededores.
              Calidad, honestidad y resultados que hablan por sí solos.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "#38bdf8" }}>
              Servicios
            </p>
            <ul className="flex flex-col gap-2">
              {[
                "Lavado Exterior Express",
                "Limpieza de Vestiduras",
                "Pulido & Encerado",
                "Cera Cerámica (Coating)",
                "Lavado de Motor",
                "Descontaminado de Pintura",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#servicios"
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "#475569" }}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "#38bdf8" }}>
              Contacto
            </p>
            <div className="flex flex-col gap-2 text-sm" style={{ color: "#475569" }}>
              <p>Calle Cuauhtémoc s/n</p>
              <p>Delegación Capultitlán, Toluca</p>
              <a
                href="tel:+527221234567"
                className="hover:text-white transition-colors"
                style={{ color: "#475569" }}
              >
                (722) 123-4567
              </a>
              <a
                href="https://wa.me/527221234567"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors"
                style={{ color: "#38bdf8" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#7dd3fc")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#38bdf8")}
              >
                WhatsApp →
              </a>
            </div>
          </div>
        </div>

        {/* Security Audit — sello de autor */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{
            background: "rgba(34,211,238,0.04)",
            border: "1px solid rgba(34,211,238,0.1)",
          }}
        >
          <div
            className="p-2.5 rounded-lg flex-shrink-0"
            style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.18)" }}
          >
            <ShieldCheck className="w-5 h-5" style={{ color: "#22d3ee" }} />
          </div>
          <div className="flex-1">
            <p className="font-mono text-xs tracking-widest uppercase mb-0.5" style={{ color: "#22d3ee" }}>
              Auditoría de Seguridad Web
            </p>
            <p className="text-sm" style={{ color: "#475569" }}>
              Este sitio fue construido con buenas prácticas de seguridad: encabezados HTTP seguros, HTTPS enforced, sin
              datos sensibles expuestos en cliente y código auditado. Archivo de integridad{" "}
              <a
                href="/security-check.json"
                className="font-mono text-xs transition-colors hover:text-white"
                style={{ color: "#22d3ee" }}
              >
                security-check.json
              </a>{" "}
              disponible. Desarrollado por{" "}
              <Link
                href="/"
                className="font-mono font-bold transition-colors hover:text-white"
                style={{ color: "#22d3ee" }}
              >
                ERICK OMG
              </Link>{" "}
              — Ingeniería de Software & Ciberseguridad.
            </p>
          </div>
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-white"
            style={{ color: "#22d3ee" }}
          >
            Portafolio
            <ExternalLink className="w-3 h-3" />
          </Link>
        </motion.div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <p className="font-mono text-xs" style={{ color: "#1e293b" }}>
            © {year} Autolavado Marco. Todos los derechos reservados.
          </p>
          <p className="font-mono text-xs" style={{ color: "#1e293b" }}>
            Diseñado & desarrollado por{" "}
            <Link href="/" className="hover:text-white transition-colors" style={{ color: "#334155" }}>
              ERICK OMG
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
