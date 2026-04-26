"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const tabs = ["Desayunos", "Bebidas"] as const;
type Tab = (typeof tabs)[number];

const menuData: Record<Tab, { nombre: string; descripcion: string; precio: string; tag?: string }[]> = {
  Desayunos: [
    {
      nombre: "Chilaquiles Verdes",
      descripcion: "Tortillas bañadas en salsa verde tatemada, crema espesa, queso fresco y cebolla morada. Con pollo deshebrado a elección.",
      precio: "$95",
      tag: "La casa",
    },
    {
      nombre: "Chilaquiles Rojos",
      descripcion: "Salsa roja de chile guajillo y jitomate asado, crema y queso cotija. El clásico que nunca falla.",
      precio: "$90",
      tag: "Favorito",
    },
    {
      nombre: "Enchiladas Verdes",
      descripcion: "Tortillas rellenas de pollo deshebrado, bañadas en mole verde de pepita, crema y queso añejo.",
      precio: "$100",
    },
    {
      nombre: "Enfrijoladas",
      descripcion: "Tortillas en caldillo de frijol negro con epazote, queso fresco y cebolla. Simple y reconfortante.",
      precio: "$85",
      tag: "Vegetariana",
    },
    {
      nombre: "Molletes de la Casa",
      descripcion: "Pan bolillo tostado, frijoles refritos con manteca, queso Oaxaca fundido y pico de gallo fresco.",
      precio: "$80",
    },
    {
      nombre: "Huevo a la Mexicana",
      descripcion: "Huevo revuelto al comal con jitomate, cebolla, chile serrano y cilantro. Con frijoles de olla y tortillas hechas a mano.",
      precio: "$90",
      tag: "Clásico",
    },
  ],
  Bebidas: [
    {
      nombre: "Café de Olla",
      descripcion: "Café negro preparado en olla de barro con piloncillo, canela y clavo. Tradición pura desde las 7 de la mañana.",
      precio: "$45",
      tag: "Tradicional",
    },
    {
      nombre: "Café Americano",
      descripcion: "Grano 100% arábica, tueste medio de origen Veracruz. Limpio y perfumado. El acompañante ideal.",
      precio: "$40",
    },
    {
      nombre: "Jugo de Naranja",
      descripcion: "Naranja recién exprimida al momento del pedido. Grande, fresco y cargado de vitamina C.",
      precio: "$55",
    },
    {
      nombre: "Agua de Jamaica",
      descripcion: "Preparada cada mañana con flor de Jamaica, piloncillo y una pizca de canela. Servida con hielo.",
      precio: "$40",
      tag: "De temporada",
    },
    {
      nombre: "Licuado de Plátano",
      descripcion: "Plátano, leche entera de rancho, extracto de vainilla y un toque de canela en polvo.",
      precio: "$50",
    },
    {
      nombre: "Atole de Guayaba",
      descripcion: "Atole artesanal preparado en cazuela de barro con guayaba fresca, masa de maíz y piloncillo.",
      precio: "$50",
      tag: "Especial",
    },
  ],
};

export function BuhoMenu() {
  const [activeTab, setActiveTab] = useState<Tab>("Desayunos");

  return (
    <section
      id="menu"
      className="py-28 px-4"
      style={{ background: "#f5efe6" }}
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
            Lo que más nos piden
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "#2c1810",
            }}
          >
            El menú del día
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10" style={{ background: "rgba(44,24,16,0.15)" }} />
            <span style={{ color: "#b5451b" }}>✦</span>
            <span className="h-px w-10" style={{ background: "rgba(44,24,16,0.15)" }} />
          </div>
        </motion.div>

        {/* Tabs */}
        <div
          className="flex justify-center gap-1 mb-12 p-1 rounded-full mx-auto w-fit"
          style={{ background: "rgba(44,24,16,0.06)", border: "1px solid rgba(44,24,16,0.08)" }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-7 py-2.5 text-sm rounded-full transition-all duration-300 font-medium"
              style={{
                color: activeTab === tab ? "#faf6f0" : "#8b6f5e",
                background: activeTab === tab ? "#b5451b" : "transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {menuData[activeTab].map((item, i) => (
              <motion.div
                key={item.nombre}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
                className="group rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(44,24,16,0.07)",
                  boxShadow: "0 1px 4px rgba(44,24,16,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(181,69,27,0.28)";
                  e.currentTarget.style.boxShadow = "0 6px 24px rgba(181,69,27,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(44,24,16,0.07)";
                  e.currentTarget.style.boxShadow = "0 1px 4px rgba(44,24,16,0.04)";
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className="text-base font-semibold leading-snug"
                    style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      color: "#2c1810",
                    }}
                  >
                    {item.nombre}
                  </h3>
                  {item.tag && (
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5"
                      style={{
                        color: "#b5451b",
                        background: "rgba(181,69,27,0.1)",
                        border: "1px solid rgba(181,69,27,0.18)",
                      }}
                    >
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Terracotta divider */}
                <div
                  className="h-px w-8 transition-all duration-300 group-hover:w-14"
                  style={{ background: "#b5451b" }}
                />

                {/* Description */}
                <p className="text-sm leading-relaxed flex-1" style={{ color: "#8b6f5e" }}>
                  {item.descripcion}
                </p>

                {/* Price */}
                <p
                  className="text-base font-bold"
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    color: "#b5451b",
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
          style={{ color: "#a08070" }}
        >
          Precios en MXN · IVA incluido · Platillos sujetos a disponibilidad · Pregunta por nuestros especiales del día
        </motion.p>
      </div>
    </section>
  );
}
