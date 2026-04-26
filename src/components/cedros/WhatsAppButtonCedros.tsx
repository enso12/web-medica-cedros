"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function WhatsAppButtonCedros() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="https://wa.me/527221234567?text=Hola!%20Quisiera%20pedir%20informes%20o%20consultar%20disponibilidad%20en%20la%20Cl%C3%ADnica%20Los%20Cedros"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3.5 rounded-full shadow-lg"
          style={{
            background: "#25D366",
            color: "#ffffff",
            boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
            minHeight: "48px",
          }}
          aria-label="Pedir informes o consultar disponibilidad por WhatsApp"
        >
          <MessageCircle size={18} />
          <span className="text-xs font-bold pr-0.5" style={{ letterSpacing: "0.02em" }}>
            Pedir informes
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
