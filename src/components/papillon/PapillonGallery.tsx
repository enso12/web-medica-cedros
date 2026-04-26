"use client";

import { motion } from "framer-motion";

const galleryItems = [
  {
    title: "Crepa Suzette",
    subtitle: "Flambée a la vista",
    accent: "#b8955a",
    size: "large",
    pattern: "radial-gradient(ellipse at 30% 40%, rgba(184,149,90,0.25) 0%, rgba(26,18,7,0.08) 60%, transparent 80%), linear-gradient(135deg, #1a1207 0%, #2d1f0e 100%)",
    icon: "✦",
  },
  {
    title: "Café de Especialidad",
    subtitle: "Origen: Oaxaca",
    accent: "#6b4c2a",
    size: "small",
    pattern: "radial-gradient(ellipse at 60% 30%, rgba(107,76,42,0.4) 0%, rgba(26,18,7,0.1) 70%, transparent 90%), linear-gradient(135deg, #0e0b07 0%, #1a1207 100%)",
    icon: "☕",
  },
  {
    title: "Crème Brûlée",
    subtitle: "Vainilla de Papantla",
    accent: "#c9a96e",
    size: "small",
    pattern: "radial-gradient(circle at 50% 60%, rgba(201,169,110,0.2) 0%, rgba(26,18,7,0.05) 65%, transparent 85%), linear-gradient(160deg, #1a1207 0%, #241709 100%)",
    icon: "◈",
  },
  {
    title: "La Bretona",
    subtitle: "Jamón serrano & brie",
    accent: "#72323b",
    size: "medium",
    pattern: "radial-gradient(ellipse at 20% 70%, rgba(114,50,59,0.3) 0%, rgba(26,18,7,0.08) 60%, transparent 80%), linear-gradient(120deg, #0f0507 0%, #1a1207 100%)",
    icon: "❧",
  },
  {
    title: "Tarta Tatin",
    subtitle: "Manzana & calvados",
    accent: "#b8955a",
    size: "medium",
    pattern: "radial-gradient(circle at 70% 20%, rgba(184,149,90,0.22) 0%, rgba(26,18,7,0.06) 55%, transparent 80%), linear-gradient(140deg, #1a1207 0%, #261a0c 100%)",
    icon: "⬡",
  },
  {
    title: "Galería completa",
    subtitle: "Visítanos en Paseo Colón",
    accent: "#b8955a",
    size: "wide",
    pattern: "linear-gradient(135deg, #1a1207 0%, #2d1f0e 50%, #1a1207 100%)",
    icon: "↗",
  },
];

const sizeClasses: Record<string, string> = {
  large: "col-span-1 md:col-span-2 row-span-2 min-h-[300px]",
  small: "col-span-1 row-span-1 min-h-[140px]",
  medium: "col-span-1 row-span-1 min-h-[180px]",
  wide: "col-span-1 md:col-span-2 row-span-1 min-h-[140px]",
};

export function PapillonGallery() {
  return (
    <section
      id="galeria"
      className="py-28 px-4"
      style={{ background: "#f5f0e8" }}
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
            La Galerie
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "#1a1207",
            }}
          >
            Una experiencia
            <br />
            <span style={{ color: "#b8955a" }}>con todos los sentidos</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10" style={{ background: "rgba(26,18,7,0.15)" }} />
            <span className="text-base" style={{ color: "#b8955a" }}>✦</span>
            <span className="h-px w-10" style={{ background: "rgba(26,18,7,0.15)" }} />
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 auto-rows-auto">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${sizeClasses[item.size]}`}
              style={{ background: item.pattern }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Gold corner ornament */}
              <div
                className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-300 text-sm"
                style={{ color: item.accent }}
              >
                {item.icon}
              </div>

              {/* Subtle grain texture overlay */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                  backgroundSize: "150px",
                }}
              />

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at 50% 50%, ${item.accent}15 0%, transparent 70%)`,
                }}
              />

              {/* Bottom gradient + text */}
              <div
                className="absolute bottom-0 left-0 right-0 p-5"
                style={{
                  background:
                    "linear-gradient(to top, rgba(26,18,7,0.85) 0%, rgba(26,18,7,0.3) 60%, transparent 100%)",
                }}
              >
                <p
                  className="text-xs font-medium mb-0.5 tracking-wide"
                  style={{ color: item.accent }}
                >
                  {item.subtitle}
                </p>
                <h3
                  className="font-semibold text-base leading-snug"
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    color: "#faf7f2",
                  }}
                >
                  {item.title}
                </h3>
              </div>

              {/* Top fade for large cards */}
              {item.size === "large" && (
                <div className="absolute inset-x-0 top-0 h-24 flex items-center justify-center">
                  <span
                    className="text-5xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                    style={{ color: item.accent }}
                  >
                    ✦
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs mt-8"
          style={{ color: "#9a8878" }}
        >
          Fotografía próximamente · Cada platillo preparado con ingredientes de temporada
        </motion.p>
      </div>
    </section>
  );
}
