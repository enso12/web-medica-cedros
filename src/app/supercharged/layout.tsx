import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Supercharged Fitness Center — Toluca | Gym & Entrenamiento Funcional",
  description:
    "El gym más completo de Toluca. Musculación, CrossFit, cardio y nutrición deportiva. Más de 300 equipos, entrenadores certificados y membresías desde $499/mes. ¡Primera semana gratis!",
  keywords: [
    "gym Toluca",
    "gimnasio Toluca",
    "fitness Toluca",
    "CrossFit Toluca",
    "entrenamiento funcional Toluca",
    "musculación Estado de México",
    "Supercharged Fitness",
    "nutrición deportiva Toluca",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "Supercharged Fitness Center — El Gym Más Completo de Toluca",
    description:
      "Musculación, CrossFit, cardio y nutrición deportiva en el corazón de Toluca. Primera semana gratis.",
    siteName: "Supercharged Fitness Center",
  },
  twitter: {
    card: "summary_large_image",
    title: "Supercharged Fitness Center — Toluca",
    description:
      "Musculación, CrossFit, cardio y nutrición deportiva. Primera semana gratis.",
  },
};

export default function SuperchargedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
