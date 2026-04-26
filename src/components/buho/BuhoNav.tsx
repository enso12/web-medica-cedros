"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Menú", href: "#menu" },
  { label: "Galería", href: "#galeria" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export function BuhoNav() {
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
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(250,246,240,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(181,69,27,0.1)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 1px 16px rgba(92,61,46,0.06)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col leading-none group">
          <span
            className="text-2xl font-bold tracking-wide transition-opacity group-hover:opacity-75"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "#2c1810",
              letterSpacing: "0.04em",
            }}
          >
            El Búho
          </span>
          <span
            className="text-[10px] tracking-[0.28em] uppercase mt-0.5"
            style={{ color: "#b5451b" }}
          >
            Restaurante · Capultitlán
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-sm tracking-wide transition-colors duration-200 group"
              style={{ color: "#8b6f5e" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#2c1810")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8b6f5e")}
            >
              {link.label}
              <span
                className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                style={{ background: "#b5451b" }}
              />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="https://wa.me/527221234567?text=Hola!%20Quisiera%20hacer%20una%20reservaci%C3%B3n%20en%20El%20B%C3%BAho%20Restaurante"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex text-sm font-medium px-5 py-2.5 rounded-lg transition-all duration-200"
          style={{ background: "#b5451b", color: "#faf6f0", letterSpacing: "0.03em" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#8c3414")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#b5451b")}
        >
          Reservar Mesa
        </a>

        {/* Mobile button */}
        <button
          className="md:hidden p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
          style={{ color: "#2c1810" }}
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
          className="md:hidden border-t px-6 py-5 flex flex-col gap-4"
          style={{ background: "#faf6f0", borderColor: "rgba(181,69,27,0.1)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm"
              style={{ color: "#2c1810" }}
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
            style={{ background: "#b5451b", color: "#faf6f0" }}
          >
            Reservar Mesa
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
