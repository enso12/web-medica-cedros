"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WA_URL =
  "https://wa.me/527221234567?text=Hola!%20Vi%20su%20página%20y%20me%20interesa%20conocer%20más%20sobre%20las%20membresías%20de%20Supercharged%20Fitness.";

export function WhatsAppButton() {
  return (
    <motion.a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full font-bold text-sm shadow-lg"
      style={{
        background: "#25D366",
        color: "#fff",
        boxShadow: "0 0 24px rgba(37,211,102,0.4)",
      }}
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline">¡Contáctanos!</span>

      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping"
        style={{ background: "rgba(37,211,102,0.3)" }}
      />
    </motion.a>
  );
}
