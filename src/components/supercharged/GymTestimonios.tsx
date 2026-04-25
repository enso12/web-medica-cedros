"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonios = [
  {
    nombre: "Carlos M.",
    tiempo: "Miembro desde hace 2 años",
    rating: 5,
    texto:
      "El mejor gym de Toluca sin discusión. Los entrenadores realmente te guían, no te dejan solo. Bajé 18kg en 8 meses y subí bastante músculo. El área de pesas es enorme y siempre hay equipo disponible.",
    initials: "CM",
    color: "#a3e635",
  },
  {
    nombre: "Valeria R.",
    tiempo: "Miembro desde hace 1 año",
    rating: 5,
    texto:
      "Las clases de spinning son increíbles. La instructora Mariana es súper motivadora. El lugar está siempre limpio y el ambiente es muy bueno. Ya le recomendé Supercharged a toda mi familia.",
    initials: "VR",
    color: "#f97316",
  },
  {
    nombre: "Diego S.",
    tiempo: "Miembro hace 6 meses",
    rating: 5,
    texto:
      "Vengo de las 6am al CrossFit y honestamente es lo mejor que me ha pasado. La comunidad es increíble, todos se apoyan. Los entrenadores son muy profesionales y el equipo está en perfectas condiciones.",
    initials: "DS",
    color: "#22d3ee",
  },
  {
    nombre: "Ana L.",
    tiempo: "Miembro desde hace 3 años",
    rating: 5,
    texto:
      "La nutrióloga del gym me cambió la vida. Con su plan y los entrenamientos logré mis metas en 5 meses. El servicio al cliente es excelente, siempre resuelven cualquier duda al momento.",
    initials: "AL",
    color: "#a855f7",
  },
  {
    nombre: "Roberto H.",
    tiempo: "Miembro desde hace 8 meses",
    rating: 4,
    texto:
      "Muy buen gimnasio. Tiene todo: cardio, pesas, clases grupales y nutrición. Estacionamiento amplio y la ubicación es conveniente. El precio es justo para la calidad que ofrecen.",
    initials: "RH",
    color: "#4ade80",
  },
  {
    nombre: "Sofía G.",
    tiempo: "Miembro desde hace 1 año",
    rating: 5,
    texto:
      "Empecé en Yoga y ya llevo 12 meses viniendo. El ambiente es muy motivador, nunca me he sentido fuera de lugar siendo principiante. Las instalaciones están siempre impecables. 100% recomendado.",
    initials: "SG",
    color: "#fb923c",
  },
];

export function GymTestimonios() {
  return (
    <section id="testimonios" className="py-28 px-4 bg-[#060606]">
      <div
        className="absolute left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(163,230,53,0.2), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p
            className="font-mono text-xs tracking-[0.25em] uppercase mb-3"
            style={{ color: "#a3e635" }}
          >
            // testimonios
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Lo que dicen nuestros
          </h2>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: "#4a5568" }}>
            miembros en Google.
          </h2>

          {/* Aggregate rating */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-current" style={{ color: "#facc15" }} />
              ))}
            </div>
            <span className="text-white font-bold text-lg">4.8</span>
            <span className="font-mono text-sm" style={{ color: "#64748b" }}>
              · 340+ reseñas en Google Maps
            </span>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonios.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
              className="rounded-xl p-6 flex flex-col gap-4"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-current" style={{ color: "#facc15" }} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed flex-1" style={{ color: "#94a3b8" }}>
                &ldquo;{t.texto}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-black flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.nombre}</p>
                  <p className="text-[11px] font-mono" style={{ color: "#4a5568" }}>
                    {t.tiempo}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
