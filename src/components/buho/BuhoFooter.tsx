"use client";

export function BuhoFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 px-4" style={{ background: "#2c1810" }}>
      <div className="max-w-6xl mx-auto">
        {/* Ornament */}
        <div className="flex items-center gap-4 mb-10">
          <span className="flex-1 h-px" style={{ background: "rgba(181,69,27,0.3)" }} />
          <span style={{ color: "#b5451b", fontSize: "1rem" }}>✦</span>
          <span className="flex-1 h-px" style={{ background: "rgba(181,69,27,0.3)" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <p
              className="text-2xl font-bold mb-1"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif", color: "#faf6f0", letterSpacing: "0.04em" }}
            >
              El Búho
            </p>
            <p className="text-[10px] tracking-[0.28em] uppercase mb-4" style={{ color: "#b5451b" }}>
              Restaurante · Capultitlán
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "#8b6f5e" }}>
              Desayunos artesanales con el sabor de siempre. Café de olla, chilaquiles y pan de dulce
              desde las 7 de la mañana en Calle Morelos 121.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs tracking-[0.25em] uppercase mb-4 font-medium" style={{ color: "#b5451b" }}>
              Menú
            </p>
            <nav className="flex flex-col gap-2.5">
              {["Desayunos", "Bebidas", "Galería", "Reservar Mesa"].map((l) => (
                <a
                  key={l}
                  href={l === "Reservar Mesa" ? "https://wa.me/527221234567" : "#menu"}
                  target={l === "Reservar Mesa" ? "_blank" : undefined}
                  rel={l === "Reservar Mesa" ? "noopener noreferrer" : undefined}
                  className="text-xs transition-colors duration-200"
                  style={{ color: "#8b6f5e" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#faf6f0")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#8b6f5e")}
                >
                  {l}
                </a>
              ))}
            </nav>
          </div>

          {/* CTA */}
          <div>
            <p className="text-xs tracking-[0.25em] uppercase mb-4 font-medium" style={{ color: "#b5451b" }}>
              Visítanos
            </p>
            <p className="text-xs mb-1" style={{ color: "#8b6f5e" }}>
              Calle Morelos 121
            </p>
            <p className="text-xs mb-4" style={{ color: "#8b6f5e" }}>
              Delegación Capultitlán, Toluca, Edo. Méx.
            </p>
            <a
              href="https://wa.me/527221234567?text=Hola!%20Quisiera%20una%20mesa%20en%20El%20B%C3%BAho"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-medium px-5 py-2.5 rounded-lg transition-all duration-200"
              style={{ background: "#b5451b", color: "#faf6f0" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#8c3414")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#b5451b")}
            >
              Reservar por WhatsApp
            </a>
          </div>
        </div>

        <div className="h-px mb-6" style={{ background: "rgba(181,69,27,0.15)" }} />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px]" style={{ color: "#5c3d2e" }}>
            © {year} El Búho Restaurante · Capultitlán, Toluca, Estado de México
          </p>
          <p className="text-[11px]" style={{ color: "#5c3d2e" }}>
            Sitio desarrollado por{" "}
            <a
              href="https://enso12.github.io/portfolio-erick-omg/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200"
              style={{ color: "#b5451b" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e8a87c")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#b5451b")}
            >
              ERICK OMG
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
