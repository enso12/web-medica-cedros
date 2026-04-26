"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Plus, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Agendar Cita", href: "#cita" },
  { label: "Privacidad", href: "#privacidad" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export function DentalNav() {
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
        background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.85)",
        borderBottom: scrolled ? "1px solid rgba(21,101,192,0.1)" : "1px solid transparent",
        backdropFilter: "blur(14px)",
        boxShadow: scrolled ? "0 1px 16px rgba(21,101,192,0.06)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200"
            style={{ background: "#1565C0" }}
          >
            <Plus className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div className="leading-none">
            <span
              className="block text-sm font-bold tracking-wide"
              style={{ color: "#0d1b2a" }}
            >
              Clínica Dental
            </span>
            <span
              className="block text-[10px] tracking-[0.2em] uppercase"
              style={{ color: "#1565C0" }}
            >
              Metepec
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.slice(0, -1).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm transition-colors duration-200"
              style={{ color: "#546e7a" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1565C0")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#546e7a")}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://wa.me/527221234567?text=Hola!%20Quisiera%20agendar%20una%20cita%20en%20la%20Cl%C3%ADnica%20Dental%20Metepec"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-5 py-2.5 rounded-lg transition-all duration-200"
            style={{ background: "#1565C0", color: "#ffffff", letterSpacing: "0.02em" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0d47a1")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#1565C0")}
          >
            Agendar Cita
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-1.5 rounded-lg transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
          style={{ color: "#1565C0" }}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t px-6 py-5 flex flex-col gap-4"
          style={{ background: "#ffffff", borderColor: "rgba(21,101,192,0.1)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm"
              style={{ color: "#0d1b2a" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/527221234567"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-5 py-2.5 rounded-lg text-center"
            style={{ background: "#1565C0", color: "#ffffff" }}
          >
            Agendar Cita
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
