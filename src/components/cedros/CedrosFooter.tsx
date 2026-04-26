"use client";

import { Plus, Lock } from "lucide-react";

export function CedrosFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-12 px-4"
      style={{ background: "#0f172a" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #0369a1, #059669)" }}
              >
                <Plus className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span className="block text-sm font-bold" style={{ color: "#f8fafc" }}>
                  Clínica Los Cedros
                </span>
                <span className="block text-[10px] tracking-[0.18em] uppercase" style={{ color: "#38bdf8" }}>
                  Especialidades Médicas
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed max-w-xs mb-4" style={{ color: "#64748b" }}>
              Atención médica especializada con calidez humana en la Colonia Ocho Cedros, Toluca.
              Medicina Interna, Nefrología, Infectología, Vacunación y Urgencias 24h.
            </p>

            {/* Privacy & Security note — the ERICK OMG seal */}
            <div
              className="flex items-start gap-2.5 p-3 rounded-xl"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <Lock size={13} style={{ color: "#38bdf8", flexShrink: 0, marginTop: 1 }} />
              <p className="text-[11px] leading-relaxed" style={{ color: "#64748b" }}>
                <span style={{ color: "#94a3b8" }}>Privacidad y navegación segura:</span>{" "}
                Este sitio opera bajo conexión cifrada (HTTPS/TLS). No almacenamos datos de salud
                en el navegador. Cumplimos la LFPDPPP para la protección de datos personales.
              </p>
            </div>
          </div>

          {/* Especialidades */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "#0369a1" }}>
              Especialidades
            </p>
            <nav className="flex flex-col gap-2">
              {[
                "Medicina Interna",
                "Infectología",
                "Nefrología",
                "Vacunación",
                "Control Crónico",
                "Urgencias 24h",
              ].map((s) => (
                <a
                  key={s}
                  href="#especialidades"
                  className="text-xs transition-colors duration-200"
                  style={{ color: "#475569" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#f8fafc")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
                >
                  {s}
                </a>
              ))}
            </nav>
          </div>

          {/* Info */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "#059669" }}>
              Clínica
            </p>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Servicios Destacados", href: "#servicios" },
                { label: "Cómo Llegar", href: "#ubicacion" },
                { label: "Pedir Informes", href: "https://wa.me/527221234567" },
                { label: "Urgencias", href: "tel:+527221234567" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") || l.href.startsWith("tel") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-xs transition-colors duration-200"
                  style={{ color: "#475569" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#f8fafc")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-[11px]" style={{ color: "#334155" }}>
            © {year} Clínica de Especialidades Médicas Los Cedros · Colonia Ocho Cedros, Toluca, Edo. Méx.
          </p>
          <p className="text-[11px]" style={{ color: "#334155" }}>
            Sitio desarrollado por{" "}
            <a
              href="https://enso12.github.io/portfolio-erick-omg/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#38bdf8" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#7dd3fc")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#38bdf8")}
            >
              ERICK OMG
            </a>{" "}
            · Seguridad y rendimiento verificados
          </p>
        </div>
      </div>
    </footer>
  );
}
