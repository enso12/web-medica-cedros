import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clínica Los Cedros | Especialidades Médicas en Toluca · Urgencias 24h",
  description:
    "Clínica de Especialidades Médicas Los Cedros en Toluca, Estado de México. Medicina Interna, Infectología, Nefrología, Vacunación, control de Diabetes e Hipertensión. Urgencias 24 horas. Calle Eduardo González y Pichardo 1910-2B, Col. Ocho Cedros.",
  keywords: [
    "clínica médica Toluca",
    "especialidades médicas Toluca",
    "urgencias 24 horas Toluca",
    "medicina interna Toluca",
    "infectología Toluca",
    "nefrología Toluca",
    "vacunación adultos Toluca",
    "control diabetes Toluca",
    "control hipertensión Toluca",
    "clínica Ocho Cedros Toluca",
    "médico especialista Toluca",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "Clínica Los Cedros — Especialidades Médicas · Toluca",
    description:
      "Atención médica especializada con calidez humana. Medicina Interna, Nefrología, Infectología, Vacunación y Urgencias 24h en Toluca, Estado de México.",
    siteName: "Clínica de Especialidades Médicas Los Cedros",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clínica Los Cedros — Urgencias 24h · Toluca",
    description:
      "Especialidades médicas, vacunación y control de enfermedades crónicas. Col. Ocho Cedros, Toluca, Edo. Méx.",
  },
};

export default function CedrosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <style>{`
        body { background-color: #ffffff !important; color: #0f172a !important; }
      `}</style>
      {children}
    </div>
  );
}
