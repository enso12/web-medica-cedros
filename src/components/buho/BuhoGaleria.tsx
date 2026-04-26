"use client";

import { motion } from "framer-motion";

const platillos = [
  {
    nombre: "Chilaquiles Verdes",
    sub: "Con pollo y crema",
    size: "large",
    palette: "radial-gradient(ellipse at 30% 40%, rgba(125,140,92,0.5) 0%, rgba(92,61,46,0.3) 60%, rgba(44,24,16,0.85) 100%)",
    icon: "🫙",
  },
  {
    nombre: "Café de Olla",
    sub: "En barro de Tlaquepaque",
    size: "small",
    palette: "radial-gradient(ellipse at 60% 30%, rgba(92,61,46,0.6) 0%, rgba(44,24,16,0.9) 80%)",
    icon: "☕",
  },
  {
    nombre: "Pan de Dulce",
    sub: "Horneado cada mañana",
    size: "small",
    palette: "radial-gradient(ellipse at 40% 60%, rgba(181,69,27,0.45) 0%, rgba(44,24,16,0.88) 80%)",
    icon: "🥐",
  },
  {
    nombre: "Enchiladas Verdes",
    sub: "Mole verde de pepita",
    size: "medium",
    palette: "radial-gradient(ellipse at 20% 70%, rgba(125,140,92,0.4) 0%, rgba(44,24,16,0.87) 80%)",
    icon: "🌿",
  },
  {
    nombre: "Molletes",
    sub: "Con frijoles y queso",
    size: "medium",
    palette: "radial-gradient(ellipse at 70% 20%, rgba(181,69,27,0.4) 0%, rgba(92,61,46,0.3) 50%, rgba(44,24,16,0.88) 80%)",
    icon: "🫘",
  },
  {
    nombre: "Nuestro Espacio",
    sub: "Ambiente familiar y acogedor",
    size: "wide",
    palette: "linear-gradient(135deg, rgba(92,61,46,0.9) 0%, rgba(44,24,16,0.95) 100%)",
    icon: "🦉",
  },
];

const sizeClasses: Record<string, string> = {
  large: "col-span-1 md:col-span-2 row-span-2 min-h-[300px]",
  small: "col-span-1 row-span-1 min-h-[140px]",
  medium: "col-span-1 row-span-1 min-h-[180px]",
  wide: "col-span-1 md:col-span-2 row-span-1 min-h-[140px]",
};

export function BuhoGaleria() {
  return (
    <section
      id="galeria"
      className="py-28 px-4"
      style={{ background: "#faf6f0" }}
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
            style={{ color: "#b5451b" }}
          >
            La Galería
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "#2c1810",
            }}
          >
            Platillos que
            <br />
            <span style={{ color: "#b5451b" }}>se disfrutan dos veces</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10" style={{ background: "rgba(44,24,16,0.15)" }} />
            <span style={{ color: "#b5451b" }}>✦</span>
            <span className="h-px w-10" style={{ background: "rgba(44,24,16,0.15)" }} />
          </div>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 auto-rows-auto">
          {platillos.map((p, i) => (
            <motion.div
              key={p.nombre}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${sizeClasses[p.size]}`}
              style={{ background: p.palette }}
              whileHover={{ scale: 1.015 }}
            >
              {/* Grain overlay */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                  backgroundSize: "150px",
                }}
              />

              {/* Emoji icon top-right */}
              <div className="absolute top-4 right-4 text-xl opacity-30 group-hover:opacity-60 transition-opacity duration-300">
                {p.icon}
              </div>

              {/* Hover warm glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "radial-gradient(ellipse at 50% 50%, rgba(181,69,27,0.15) 0%, transparent 70%)",
                }}
              />

              {/* Bottom text */}
              <div
                className="absolute bottom-0 left-0 right-0 p-5"
                style={{
                  background: "linear-gradient(to top, rgba(44,24,16,0.8) 0%, transparent 100%)",
                }}
              >
                <p className="text-[11px] font-medium mb-0.5" style={{ color: "#e8a87c" }}>
                  {p.sub}
                </p>
                <h3
                  className="font-semibold text-base"
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    color: "#faf6f0",
                  }}
                >
                  {p.nombre}
                </h3>
              </div>

              {/* Large icon for big card */}
              {p.size === "large" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl opacity-8 group-hover:opacity-15 transition-opacity duration-500">
                    {p.icon}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs mt-8"
          style={{ color: "#a08070" }}
        >
          Fotografía próximamente · Platillos preparados con ingredientes frescos cada mañana
        </motion.p>
      </div>
    </section>
  );
}
