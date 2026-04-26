import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clínica Dental Metepec | Ortodoncia, Implantes & Blanqueamiento",
  description:
    "Clínica dental especializada en Metepec, Estado de México. Ortodoncia invisible, implantes dentales, blanqueamiento profesional y odontología pediátrica. Tecnología de punta y protección total de tus datos.",
  keywords: [
    "clinica dental Metepec",
    "ortodoncia Metepec",
    "implantes dentales Metepec",
    "blanqueamiento dental Metepec",
    "odontologia pediatrica Metepec",
    "dentista Metepec Estado de Mexico",
    "estetica dental Metepec",
    "cita dental Metepec",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "Clínica Dental Metepec — Expertos en Estética & Salud",
    description:
      "Tu sonrisa en manos de expertos y tecnología segura. Ortodoncia, implantes, blanqueamiento y odontología pediátrica en Metepec.",
    siteName: "Clínica Dental Metepec",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clínica Dental Metepec — Expertos en Estética & Salud",
    description:
      "Ortodoncia, implantes, blanqueamiento y odontología pediátrica. Tecnología de punta en Metepec, Edo. Méx.",
  },
};

export default function DentalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <style>{`
        body { background-color: #ffffff !important; color: #0d1b2a !important; }
        * { box-sizing: border-box; }
      `}</style>
      {children}
    </div>
  );
}
