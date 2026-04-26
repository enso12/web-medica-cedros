"use client";

import { motion } from "framer-motion";

export function PapillonFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-14 px-4"
      style={{ background: "#1a1207" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Top divider ornament */}
        <div className="flex items-center gap-4 mb-10">
          <span className="flex-1 h-px" style={{ background: "rgba(184,149,90,0.2)" }} />
          <span style={{ color: "#b8955a", fontSize: "1rem" }}>✦</span>
          <span className="flex-1 h-px" style={{ background: "rgba(184,149,90,0.2)" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <p
              className="text-2xl font-bold mb-1"
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                color: "#faf7f2",
                letterSpacing: "0.06em",
              }}
            >
              Papillon
            </p>
            <p
              className="text-xs tracking-[0.28em] uppercase mb-4"
              style={{ color: "#b8955a" }}
            >
              Bistro & Crepas
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "#9a8878" }}>
              Desde 2009, celebramos el arte de la crepa artesanal y el café de especialidad
              en el corazón de Toluca.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p
              className="text-xs tracking-[0.25em] uppercase mb-4 font-medium"
              style={{ color: "#b8955a" }}
            >
              Navegación
            </p>
            <nav className="flex flex-col gap-2.5">
              {[
                { label: "El Menú", href: "#menu" },
                { label: "Galería", href: "#galeria" },
                { label: "Nosotros", href: "#nosotros" },
                { label: "Contacto", href: "#contacto" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs transition-colors duration-200"
                  style={{ color: "#9a8878" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#faf7f2")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#9a8878")}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Reserve CTA */}
          <div>
            <p
              className="text-xs tracking-[0.25em] uppercase mb-4 font-medium"
              style={{ color: "#b8955a" }}
            >
              Reservaciones
            </p>
            <p className="text-xs mb-4" style={{ color: "#9a8878" }}>
              ¿Celebración especial o evento privado? Contáctanos directamente por WhatsApp.
            </p>
            <a
              href="https://wa.me/527221234567?text=Hola!%20Quisiera%20hacer%20una%20reservaci%C3%B3n%20en%20Papillon"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-medium px-5 py-2.5 rounded transition-all duration-200"
              style={{ background: "#b8955a", color: "#1a1207", letterSpacing: "0.04em" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#d4a96a")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#b8955a")}
            >
              Reservar mesa
            </a>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="h-px mb-6" style={{ background: "rgba(184,149,90,0.1)" }} />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px]" style={{ color: "#6b6457" }}>
            © {year} Papillon Bistro & Crepas · Toluca de Lerdo, Estado de México
          </p>
          <p className="text-[11px]" style={{ color: "#6b6457" }}>
            Sitio desarrollado por{" "}
            <a
              href="https://enso12.github.io/portfolio-erick-omg/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200"
              style={{ color: "#b8955a" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#d4a96a")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#b8955a")}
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
