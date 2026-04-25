"use client";

import { motion } from "framer-motion";
import { Star, ThumbsUp } from "lucide-react";

const testimonios = [
  {
    nombre: "Miguel Ángel T.",
    origen: "Capultitlán, Toluca",
    rating: 5,
    fecha: "Hace 2 semanas",
    texto:
      "Le hice el coating cerámico a mi pickup y quedó impresionante. Marco sabe exactamente lo que hace, muy profesional y con paciencia para explicar el proceso. Vale cada peso.",
    servicio: "Cera Cerámica",
    initials: "MT",
    helpful: 12,
    color: "#38bdf8",
  },
  {
    nombre: "Fernanda G.",
    origen: "Delegación Capultitlán",
    rating: 5,
    fecha: "Hace 1 mes",
    texto:
      "Llevé mi carro con manchas de agua muy difíciles y salió como nuevo. El pulido que hacen es increíble. Ya regresé tres veces y siempre el mismo nivel de calidad. 100% recomendado.",
    servicio: "Pulido & Encerado",
    initials: "FG",
    helpful: 8,
    color: "#8b5cf6",
  },
  {
    nombre: "Roberto E.",
    origen: "Toluca Centro",
    rating: 5,
    fecha: "Hace 3 semanas",
    texto:
      "El lavado de motor fue excelente. Otros lugares me lo habían rechazado por miedo a dañar los cables, aquí lo hicieron con toda precaución. El motor quedó como de exhibición.",
    servicio: "Lavado de Motor",
    initials: "RE",
    helpful: 15,
    color: "#f97316",
  },
  {
    nombre: "Claudia M.",
    origen: "San Mateo Atenco",
    rating: 5,
    fecha: "Hace 2 meses",
    texto:
      "Traje mi carro después de un viaje con niños pequeños... vestiduras destruidas. Las dejaron como nuevas con el tratamiento de vapor. El olor también quedó perfecto.",
    servicio: "Limpieza de Vestiduras",
    initials: "CM",
    helpful: 21,
    color: "#4ade80",
  },
  {
    nombre: "Héctor R.",
    origen: "Capultitlán",
    rating: 4,
    fecha: "Hace 5 semanas",
    texto:
      "Muy buen servicio, precios justos para la calidad que ofrecen. El Express lo tienen muy bien afinado: rápido pero sin descuidar nada. El abrillantado de rines quedó excelente.",
    servicio: "Lavado Express",
    initials: "HR",
    helpful: 6,
    color: "#06b6d4",
  },
  {
    nombre: "Patricia V.",
    origen: "Toluca Poniente",
    rating: 5,
    fecha: "Hace 1 semana",
    texto:
      "Primera vez que vengo y se ganaron un cliente fiel. El descontaminado de pintura me lo explicaron paso a paso. Se nota que aman lo que hacen. El auto quedó con un brillo que no había visto en años.",
    servicio: "Descontaminado de Pintura",
    initials: "PV",
    helpful: 9,
    color: "#fb923c",
  },
];

export function AutolavadoTestimonios() {
  return (
    <section id="testimonios" className="py-28 px-4 bg-[#08080b]">
      {/* Top separator line */}
      <div
        className="h-px mb-0 max-w-6xl mx-auto"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(56,189,248,0.2), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto pt-0">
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
            style={{ color: "#38bdf8" }}
          >
            // reseñas verificadas
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            La comunidad de Capultitlán
          </h2>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: "#1e293b" }}>
            ya lo sabe.
          </h2>

          {/* Aggregate */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-current" style={{ color: "#facc15" }} />
              ))}
            </div>
            <span className="text-white font-bold text-xl">4.7</span>
            <span className="font-mono text-sm" style={{ color: "#475569" }}>
              · 280+ reseñas en Google Maps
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
              transition={{ delay: i * 0.09, duration: 0.5, ease: "easeOut" }}
              className="rounded-xl p-6 flex flex-col gap-4"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Stars + service tag */}
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {[...Array(t.rating)].map((_, s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-current" style={{ color: "#facc15" }} />
                  ))}
                </div>
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded"
                  style={{
                    color: t.color,
                    background: `${t.color}10`,
                    border: `1px solid ${t.color}20`,
                  }}
                >
                  {t.servicio}
                </span>
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed flex-1" style={{ color: "#94a3b8" }}>
                &ldquo;{t.texto}&rdquo;
              </p>

              {/* Footer */}
              <div
                className="flex items-center justify-between pt-3 border-t"
                style={{ borderColor: "rgba(255,255,255,0.05)" }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-black flex-shrink-0"
                    style={{ background: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white leading-tight">{t.nombre}</p>
                    <p className="text-[10px] font-mono leading-tight" style={{ color: "#334155" }}>
                      {t.origen} · {t.fecha}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1" style={{ color: "#334155" }}>
                  <ThumbsUp className="w-3 h-3" />
                  <span className="text-[10px] font-mono">{t.helpful}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
