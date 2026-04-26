"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CalendarDays, Phone, User, ChevronDown, CheckCircle2, MessageCircle } from "lucide-react";

const especialidades = [
  "Ortodoncia",
  "Implantes Dentales",
  "Blanqueamiento",
  "Odontología Pediátrica",
  "Revisión General",
  "Urgencia Dental",
];

const porQueElegirnos = [
  "Primera consulta de diagnóstico sin costo",
  "Presupuesto detallado y sin sorpresas",
  "Financiamiento disponible sin intereses",
  "Equipo de radiografía digital en clínica",
  "Protección total de tus datos clínicos",
];

export function DentalCita() {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    especialidad: "",
    fecha: "",
    mensaje: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hola! Me llamo ${form.nombre}. Quisiera agendar una cita de ${form.especialidad}${form.fecha ? " para el " + form.fecha : ""}. Mi teléfono es ${form.telefono}.${form.mensaje ? " Nota: " + form.mensaje : ""}`
    );
    window.open(`https://wa.me/527221234567?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200";
  const inputStyle = {
    background: "#f8fbff",
    border: "1px solid rgba(21,101,192,0.15)",
    color: "#0d1b2a",
  };

  return (
    <section
      id="cita"
      className="py-28 px-4"
      style={{ background: "#ffffff" }}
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
            style={{ background: "#E3F2FD", color: "#1565C0" }}
          >
            Agendar Cita
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ color: "#0d1b2a" }}
          >
            Tu primera cita,
            <span style={{ color: "#1565C0" }}> sin esperas</span>
          </h2>
          <p className="text-base max-w-md mx-auto" style={{ color: "#546e7a" }}>
            Completa el formulario y te contactamos en menos de 2 horas en horario de atención.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(21,101,192,0.1)",
                boxShadow: "0 4px 24px rgba(21,101,192,0.06)",
              }}
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Nombre */}
                <div className="relative">
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "#546e7a" }}>
                    Nombre completo *
                  </label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#90CAF9" }} />
                    <input
                      required
                      type="text"
                      placeholder="Ej. María González"
                      className={inputClass}
                      style={{ ...inputStyle, paddingLeft: "2.5rem" }}
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      onFocus={(e) => (e.target.style.borderColor = "#1565C0")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(21,101,192,0.15)")}
                    />
                  </div>
                </div>

                {/* Teléfono */}
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "#546e7a" }}>
                    Teléfono / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#90CAF9" }} />
                    <input
                      required
                      type="tel"
                      placeholder="+52 722 000 0000"
                      className={inputClass}
                      style={{ ...inputStyle, paddingLeft: "2.5rem" }}
                      value={form.telefono}
                      onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                      onFocus={(e) => (e.target.style.borderColor = "#1565C0")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(21,101,192,0.15)")}
                    />
                  </div>
                </div>

                {/* Especialidad + Fecha row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "#546e7a" }}>
                      Especialidad *
                    </label>
                    <div className="relative">
                      <select
                        required
                        className={inputClass}
                        style={{ ...inputStyle, appearance: "none", paddingRight: "2.5rem" }}
                        value={form.especialidad}
                        onChange={(e) => setForm({ ...form, especialidad: e.target.value })}
                        onFocus={(e) => (e.target.style.borderColor = "#1565C0")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(21,101,192,0.15)")}
                      >
                        <option value="" disabled>Selecciona...</option>
                        {especialidades.map((esp) => (
                          <option key={esp} value={esp}>{esp}</option>
                        ))}
                      </select>
                      <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#90CAF9" }} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "#546e7a" }}>
                      Fecha preferida
                    </label>
                    <div className="relative">
                      <CalendarDays size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#90CAF9" }} />
                      <input
                        type="date"
                        className={inputClass}
                        style={{ ...inputStyle, paddingLeft: "2.5rem" }}
                        value={form.fecha}
                        onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                        onFocus={(e) => (e.target.style.borderColor = "#1565C0")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(21,101,192,0.15)")}
                      />
                    </div>
                  </div>
                </div>

                {/* Mensaje */}
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "#546e7a" }}>
                    Comentario o síntoma (opcional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Cuéntanos brevemente qué necesitas..."
                    className={inputClass}
                    style={{ ...inputStyle, resize: "none" }}
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    onFocus={(e) => (e.target.style.borderColor = "#1565C0")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(21,101,192,0.15)")}
                  />
                </div>

                {/* Privacy note */}
                <p className="text-[11px] leading-relaxed" style={{ color: "#90A4AE" }}>
                  🔒 Tu información está protegida bajo la Ley Federal de Protección de Datos
                  Personales. No compartimos tus datos con terceros.
                </p>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                  style={{ background: "#1565C0", color: "#ffffff" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#0d47a1")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#1565C0")}
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 size={16} />
                      ¡Solicitud enviada por WhatsApp!
                    </>
                  ) : (
                    <>
                      <MessageCircle size={16} />
                      Enviar solicitud de cita
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Right: Why us */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div
              className="rounded-2xl p-6"
              style={{
                background: "#E3F2FD",
                border: "1px solid rgba(21,101,192,0.1)",
              }}
            >
              <h3 className="text-base font-bold mb-4" style={{ color: "#0d1b2a" }}>
                ¿Por qué elegirnos?
              </h3>
              <ul className="flex flex-col gap-3">
                {porQueElegirnos.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: "#1565C0" }} />
                    <span className="text-sm leading-snug" style={{ color: "#37474f" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="rounded-2xl p-6"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(21,101,192,0.1)",
                boxShadow: "0 2px 12px rgba(21,101,192,0.05)",
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#1565C0" }}>
                Horario de atención
              </p>
              {[
                { days: "Lunes – Viernes", hours: "9:00 – 20:00" },
                { days: "Sábado", hours: "9:00 – 15:00" },
                { days: "Urgencias 24h", hours: "WhatsApp" },
              ].map((h) => (
                <div
                  key={h.days}
                  className="flex justify-between py-2"
                  style={{ borderBottom: "1px solid rgba(21,101,192,0.07)" }}
                >
                  <span className="text-sm" style={{ color: "#546e7a" }}>{h.days}</span>
                  <span className="text-sm font-medium" style={{ color: "#0d1b2a" }}>{h.hours}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
