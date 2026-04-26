"use client";

import { motion } from "framer-motion";
import { Lock, ShieldCheck, Eye, Server, FileCheck, AlertCircle } from "lucide-react";

const pillars = [
  {
    icon: Lock,
    title: "Cifrado SSL/TLS",
    description:
      "Toda comunicación entre tu navegador y nuestro sitio está cifrada con TLS 1.3. Tus datos viajan de forma segura en todo momento.",
  },
  {
    icon: ShieldCheck,
    title: "LFPDPPP",
    description:
      "Cumplimos la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Tu información médica es confidencial.",
  },
  {
    icon: Eye,
    title: "Sin rastreo invasivo",
    description:
      "No instalamos cookies de terceros con fines publicitarios. Únicamente analíticas anónimas para mejorar tu experiencia.",
  },
  {
    icon: Server,
    title: "Almacenamiento seguro",
    description:
      "Los registros clínicos se almacenan en servidores con acceso controlado y cifrado en reposo. Nadie accede sin autorización.",
  },
  {
    icon: FileCheck,
    title: "Aviso de privacidad",
    description:
      "Contamos con un Aviso de Privacidad completo. Puedes ejercer tus derechos ARCO (Acceso, Rectificación, Cancelación, Oposición) en todo momento.",
  },
  {
    icon: AlertCircle,
    title: "Divulgación responsable",
    description:
      "Ante cualquier incidente de seguridad, notificamos a los pacientes afectados dentro de las 72 horas siguientes, conforme a las mejores prácticas internacionales.",
  },
];

export function DentalPrivacidad() {
  return (
    <section
      id="privacidad"
      className="py-28 px-4"
      style={{ background: "#0d1b2a" }}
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
          <span
            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4 px-3 py-1 rounded-full"
            style={{ background: "rgba(21,101,192,0.2)", color: "#90CAF9" }}
          >
            Seguridad & Privacidad
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ color: "#ffffff" }}
          >
            Tus datos, bajo
            <span style={{ color: "#90CAF9" }}> candado</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#78909c" }}>
            La información médica es de las más sensibles que existen. Por eso
            aplicamos controles de seguridad de nivel clínico en cada punto de contacto.
          </p>
        </motion.div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
                className="group rounded-xl p-6 transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(144,202,249,0.1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(21,101,192,0.12)";
                  e.currentTarget.style.borderColor = "rgba(144,202,249,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(144,202,249,0.1)";
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(21,101,192,0.25)" }}
                >
                  <Icon size={18} style={{ color: "#90CAF9" }} />
                </div>
                <h3 className="text-sm font-bold mb-2" style={{ color: "#ffffff" }}>
                  {p.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#78909c" }}>
                  {p.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 py-6 px-8 rounded-2xl"
          style={{
            background: "rgba(21,101,192,0.1)",
            border: "1px solid rgba(144,202,249,0.15)",
          }}
        >
          <div className="flex items-center gap-3">
            <ShieldCheck size={22} style={{ color: "#90CAF9" }} />
            <div>
              <p className="text-sm font-semibold" style={{ color: "#ffffff" }}>
                Auditoría de seguridad aplicada
              </p>
              <p className="text-xs" style={{ color: "#78909c" }}>
                OWASP Top 10 · Headers HTTP seguros · Sin inyección de datos
              </p>
            </div>
          </div>
          <div
            className="h-px sm:h-8 sm:w-px w-full"
            style={{ background: "rgba(144,202,249,0.15)" }}
          />
          <p className="text-xs text-center sm:text-left" style={{ color: "#78909c" }}>
            Sello de seguridad implementado por{" "}
            <a
              href="https://enso12.github.io/portfolio-erick-omg/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200"
              style={{ color: "#90CAF9" }}
            >
              ERICK OMG
            </a>{" "}
            — Ingeniería de Software & Ciberseguridad
          </p>
        </motion.div>
      </div>
    </section>
  );
}
