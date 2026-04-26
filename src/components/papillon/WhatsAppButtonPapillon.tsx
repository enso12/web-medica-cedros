"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function WhatsAppButtonPapillon() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2500);
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="https://wa.me/527221234567?text=Hola!%20Quisiera%20hacer%20una%20reservaci%C3%B3n%20en%20Papillon"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full shadow-lg"
          style={{
            background: "#25D366",
            color: "#ffffff",
            boxShadow: "0 4px 20px rgba(37,211,102,0.35)",
          }}
          aria-label="Reservar por WhatsApp"
        >
          <MessageCircle size={18} />
          <span className="text-xs font-semibold pr-0.5" style={{ letterSpacing: "0.03em" }}>
            Reservar mesa
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
