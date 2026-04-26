"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Menú", href: "#menu" },
  { label: "Galería", href: "#galeria" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export function PapillonNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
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
        background: scrolled ? "rgba(250,247,242,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(26,18,7,0.08)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/papillon" className="flex flex-col items-start leading-none group">
          <span
            className="text-2xl font-bold tracking-wide group-hover:opacity-80 transition-opacity"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "#1a1207",
              letterSpacing: "0.06em",
            }}
          >
            Papillon
          </span>
          <span
            className="text-[10px] tracking-[0.3em] uppercase mt-0.5"
            style={{ color: "#b8955a" }}
          >
            Bistro & Crepas
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-sm tracking-wide transition-colors duration-200 group"
              style={{ color: "#6b6457" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1a1207")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6b6457")}
            >
              {link.label}
              <span
                className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                style={{ background: "#b8955a" }}
              />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://wa.me/527221234567?text=Hola!%20Quiero%20hacer%20una%20reservación%20en%20Papillon"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-5 py-2.5 rounded transition-all duration-200"
            style={{
              background: "#1a1207",
              color: "#faf7f2",
              letterSpacing: "0.04em",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#b8955a")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#1a1207")}
          >
            Reservar
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-px transition-all duration-200"
              style={{ background: "#1a1207" }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t px-6 py-4 flex flex-col gap-4"
          style={{
            background: "#faf7f2",
            borderColor: "rgba(26,18,7,0.08)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm tracking-wide"
              style={{ color: "#1a1207" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/527221234567"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-5 py-2.5 rounded text-center"
            style={{ background: "#1a1207", color: "#faf7f2" }}
          >
            Reservar mesa
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
