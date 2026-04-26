"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Plus, Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Especialidades", href: "#especialidades" },
  { label: "Servicios", href: "#servicios" },
  { label: "Ubicación", href: "#ubicacion" },
];

export function CedrosNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.98)" : "rgba(255,255,255,0.9)",
        borderBottom: scrolled ? "1px solid rgba(3,105,161,0.1)" : "1px solid transparent",
        backdropFilter: "blur(16px)",
        boxShadow: scrolled ? "0 1px 20px rgba(3,105,161,0.06)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 flex-shrink-0 group">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-200"
            style={{ background: "linear-gradient(135deg, #0369a1, #059669)" }}
          >
            <Plus className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <span
              className="block text-sm font-bold"
              style={{ color: "#0f172a" }}
            >
              Los Cedros
            </span>
            <span
              className="block text-[10px] tracking-[0.18em] uppercase"
              style={{ color: "#0369a1" }}
            >
              Especialidades Médicas
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm transition-colors duration-200"
              style={{ color: "#475569" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#0369a1")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+527221234567"
            className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-200"
            style={{
              color: "#059669",
              background: "rgba(5,150,105,0.08)",
              border: "1px solid rgba(5,150,105,0.2)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(5,150,105,0.15)";
              e.currentTarget.style.borderColor = "#059669";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(5,150,105,0.08)";
              e.currentTarget.style.borderColor = "rgba(5,150,105,0.2)";
            }}
          >
            <Phone size={14} />
            Urgencias 24h
          </a>
          <a
            href="https://wa.me/527221234567?text=Hola!%20Quisiera%20informes%20sobre%20la%20Cl%C3%ADnica%20Los%20Cedros"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200"
            style={{ background: "#0369a1", color: "#ffffff" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#075985")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0369a1")}
          >
            Pedir Informes
          </a>
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden p-1.5 rounded-lg"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
          style={{ color: "#0369a1" }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t px-5 py-5 flex flex-col gap-4"
          style={{ background: "#ffffff", borderColor: "rgba(3,105,161,0.1)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm py-1"
              style={{ color: "#0f172a" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-2.5 pt-1">
            <a
              href="tel:+527221234567"
              className="flex items-center justify-center gap-2 text-sm font-medium py-3 rounded-xl border"
              style={{ color: "#059669", borderColor: "rgba(5,150,105,0.3)", background: "rgba(5,150,105,0.06)" }}
            >
              <Phone size={15} />
              Urgencias 24h — Llamar
            </a>
            <a
              href="https://wa.me/527221234567"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold py-3 rounded-xl text-center"
              style={{ background: "#0369a1", color: "#ffffff" }}
            >
              Pedir Informes por WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
