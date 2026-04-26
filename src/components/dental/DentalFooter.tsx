"use client";

import { Plus } from "lucide-react";

export function DentalFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-12 px-4"
      style={{ background: "#f8fbff", borderTop: "1px solid rgba(21,101,192,0.1)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "#1565C0" }}
              >
                <Plus className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <div className="leading-none">
                <span className="block text-sm font-bold" style={{ color: "#0d1b2a" }}>
                  Clínica Dental Metepec
                </span>
                <span className="block text-[10px] tracking-[0.2em] uppercase" style={{ color: "#1565C0" }}>
                  Expertos en Estética & Salud
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: "#78909c" }}>
              Brindamos atención dental de alta especialidad con tecnología de diagnóstico digital,
              protección de datos y un equipo comprometido con tu bienestar.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: "#1565C0" }}>
              Servicios
            </p>
            <nav className="flex flex-col gap-2">
              {["Ortodoncia", "Implantes Dentales", "Blanqueamiento", "Odontología Pediátrica", "Revisión General"].map((s) => (
                <a
                  key={s}
                  href="#servicios"
                  className="text-xs transition-colors duration-200"
                  style={{ color: "#78909c" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#1565C0")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#78909c")}
                >
                  {s}
                </a>
              ))}
            </nav>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: "#1565C0" }}>
              Clínica
            </p>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Agendar Cita", href: "#cita" },
                { label: "Seguridad & Privacidad", href: "#privacidad" },
                { label: "Preguntas Frecuentes", href: "#faq" },
                { label: "Ubicación", href: "#contacto" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-xs transition-colors duration-200"
                  style={{ color: "#78909c" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#1565C0")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#78909c")}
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
          style={{ borderTop: "1px solid rgba(21,101,192,0.08)" }}
        >
          <p className="text-[11px]" style={{ color: "#90A4AE" }}>
            © {year} Clínica Dental Metepec · Metepec, Estado de México · Todos los derechos reservados
          </p>
          <p className="text-[11px]" style={{ color: "#90A4AE" }}>
            Sitio desarrollado por{" "}
            <a
              href="https://enso12.github.io/portfolio-erick-omg/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200"
              style={{ color: "#1565C0" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#0d47a1")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#1565C0")}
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
