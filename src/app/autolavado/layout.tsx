import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Autolavado Marco — Detailing Profesional en Capultitlán, Toluca",
  description:
    "El autolavado más completo de Capultitlán. Lavado exterior, lavado de motor, pulido, encerado, cera cerámica y descontaminado de pintura. Tu auto merece el mejor cuidado.",
  keywords: [
    "autolavado Toluca",
    "autolavado Capultitlán",
    "detailing Toluca",
    "pulido encerado Toluca",
    "cera cerámica Toluca",
    "lavado motor Toluca",
    "limpieza vestiduras Toluca",
    "estética automotriz Estado de México",
  ],
  authors: [{ name: "Autolavado Marco" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "Autolavado Marco — Detailing Profesional en Capultitlán",
    description:
      "Lavado, pulido, cera cerámica y detailing profesional. El brillo que tu auto merece en el corazón de Capultitlán, Toluca.",
    siteName: "Autolavado Marco",
  },
  twitter: {
    card: "summary_large_image",
    title: "Autolavado Marco — Detailing Profesional en Capultitlán, Toluca",
    description:
      "Lavado, pulido, cera cerámica y detailing profesional en Capultitlán, Toluca.",
  },
};

export default function AutolavadoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
