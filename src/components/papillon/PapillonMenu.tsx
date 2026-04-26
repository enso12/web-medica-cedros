"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const tabs = ["Crepas Saladas", "Crepas Dulces", "Especialidades"] as const;
type Tab = (typeof tabs)[number];

const menuData: Record<Tab, { nombre: string; descripcion: string; precio: string; tag?: string }[]> = {
  "Crepas Saladas": [
    {
      nombre: "La Parisienne",
      descripcion: "Jamón de pavo premium, queso gruyère, champiñones silvestres salteados y mostaza dijon artesanal.",
      precio: "$165",
      tag: "Clásico",
    },
    {
      nombre: "Provenzal",
      descripcion: "Pollo a las hierbas de Provenza, pimientos asados, queso de cabra cremoso y rúcula fresca.",
      precio: "$175",
    },
    {
      nombre: "La Bretona",
      descripcion: "Jamón serrano, queso brie fundido, cebolla caramelizada al vino tinto y manzana verde.",
      precio: "$185",
      tag: "Chef recomienda",
    },
    {
      nombre: "Niza",
      descripcion: "Atún en aceite de oliva, aceitunas negras, jitomates cherry asados, alcaparras y vinagreta de limón.",
      precio: "$170",
    },
    {
      nombre: "Bourguignon",
      descripcion: "Res estofada al vino tinto, champiñones, cebollitas de cambray y crème fraîche.",
      precio: "$195",
      tag: "Signature",
    },
    {
      nombre: "Florentina",
      descripcion: "Espinacas frescas, ricotta, nuez de castilla, ajo confitado y aceite de trufa blanca.",
      precio: "$160",
      tag: "Vegetariana",
    },
  ],
  "Crepas Dulces": [
    {
      nombre: "Suzette Clásica",
      descripcion: "Mantequilla de naranja al Grand Marnier, flambée a la vista, azúcar glass y zeste de naranja.",
      precio: "$135",
      tag: "Icónico",
    },
    {
      nombre: "Nutella & Fresas",
      descripcion: "Nutella artesanal de avellana, fresas frescas de temporada, chantilly de vainilla bourbon.",
      precio: "$125",
      tag: "Favorito",
    },
    {
      nombre: "Caramel Salé",
      descripcion: "Caramelo de flor de sal, manzana caramelizada al calvados, helado artesanal de vainilla.",
      precio: "$145",
      tag: "Chef recomienda",
    },
    {
      nombre: "Chocolat Noir",
      descripcion: "Chocolate belga 70% cacao, naranja confitada, almendras tostadas y crema batida.",
      precio: "$135",
    },
    {
      nombre: "Miel & Mascarpone",
      descripcion: "Miel de abeja de la sierra, almendras laminadas tostadas, queso mascarpone y tomillo fresco.",
      precio: "$120",
    },
    {
      nombre: "Frutos del Bosque",
      descripcion: "Mezcla de frutos rojos frescos, coulis de zarzamora, azúcar glass y chantilly ligero.",
      precio: "$130",
      tag: "De temporada",
    },
  ],
  "Especialidades": [
    {
      nombre: "Café de Especialidad",
      descripcion: "V60, Chemex o AeroPress. Origen único: Oaxaca, Chiapas o Veracruz. Tueste artesanal semanal.",
      precio: "$75–$95",
      tag: "Café",
    },
    {
      nombre: "Crème Brûlée",
      descripcion: "Clásico postre francés con vainilla de Papantla, caramelizado con soplete a la mesa.",
      precio: "$110",
      tag: "Postre",
    },
    {
      nombre: "Tarta Tatin",
      descripcion: "Tarta invertida de manzana golden caramelizada con mantequilla normanda y canela de Ceilán.",
      precio: "$115",
      tag: "Postre",
    },
    {
      nombre: "Millefeuille",
      descripcion: "Hojaldre con crema pastelera de vainilla, frutas de temporada y glaseado de frambuesa.",
      precio: "$125",
      tag: "Repostería",
    },
    {
      nombre: "Tisana de Autor",
      descripcion: "Blend de hierbas aromáticas frescas: lavanda, manzanilla, rosa silvestre y naranja. Servida en tetera.",
      precio: "$80",
      tag: "Bebida",
    },
    {
      nombre: "Mousse au Chocolat",
      descripcion: "Mousse ligero de chocolate Valrhona, tierra de cacao, flor de sal y aceite de oliva extra virgen.",
      precio: "$115",
      tag: "Postre",
    },
  ],
};

export function PapillonMenu() {
  const [activeTab, setActiveTab] = useState<Tab>("Crepas Saladas");

  return (
    <section
      id="menu"
      className="py-28 px-4"
      style={{ background: "#faf7f2" }}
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
            Notre Carte
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "#1a1207",
            }}
          >
            El menú
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10" style={{ background: "rgba(26,18,7,0.15)" }} />
            <span className="text-base" style={{ color: "#b8955a" }}>✦</span>
            <span className="h-px w-10" style={{ background: "rgba(26,18,7,0.15)" }} />
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-1 mb-14 p-1 rounded-full mx-auto w-fit"
          style={{ background: "rgba(26,18,7,0.05)", border: "1px solid rgba(26,18,7,0.08)" }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative px-6 py-2.5 text-sm rounded-full transition-all duration-300 font-medium"
              style={{
                color: activeTab === tab ? "#faf7f2" : "#6b6457",
                background: activeTab === tab ? "#1a1207" : "transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Menu items with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {menuData[activeTab].map((item, i) => (
              <motion.div
                key={item.nombre}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
                className="group rounded-xl p-6 flex flex-col gap-3 transition-all duration-300"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(26,18,7,0.07)",
                  boxShadow: "0 1px 4px rgba(26,18,7,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(184,149,90,0.3)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(184,149,90,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(26,18,7,0.07)";
                  e.currentTarget.style.boxShadow = "0 1px 4px rgba(26,18,7,0.04)";
                }}
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className="text-base font-semibold leading-snug"
                    style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      color: "#1a1207",
                    }}
                  >
                    {item.nombre}
                  </h3>
                  {item.tag && (
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5"
                      style={{
                        color: "#b8955a",
                        background: "rgba(184,149,90,0.1)",
                        border: "1px solid rgba(184,149,90,0.2)",
                      }}
                    >
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Thin gold divider */}
                <div
                  className="h-px w-8 transition-all duration-300 group-hover:w-16"
                  style={{ background: "#b8955a" }}
                />

                {/* Description */}
                <p className="text-sm leading-relaxed flex-1" style={{ color: "#6b6457" }}>
                  {item.descripcion}
                </p>

                {/* Price */}
                <p
                  className="text-base font-semibold mt-1"
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    color: "#b8955a",
                  }}
                >
                  {item.precio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs mt-10"
          style={{ color: "#9a8878" }}
        >
          Precios en MXN · IVA incluido · Menú de temporada sujeto a cambios · Informamos sobre alergenos
        </motion.p>
      </div>
    </section>
  );
}
