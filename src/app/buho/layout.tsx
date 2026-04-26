import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "El Búho Restaurante | Desayunos Tradicionales en Capultitlán, Toluca",
  description:
    "Desayunos artesanales, café de olla y ambiente familiar en el corazón de Capultitlán, Toluca. Chilaquiles, enchiladas, pan de dulce y el mejor café de especialidad. Ven a desayunar.",
  keywords: [
    "desayunos Capultitlán",
    "restaurante Capultitlán Toluca",
    "chilaquiles Toluca",
    "café de olla Toluca",
    "desayunos tradicionales Toluca",
    "El Búho restaurante Toluca",
    "comida mexicana Capultitlán",
    "enchiladas Toluca",
    "desayunos caseros Toluca",
    "restaurante familiar Toluca",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "El Búho Restaurante — Capultitlán, Toluca",
    description:
      "El sabor de hogar en el corazón de Capultitlán. Desayunos tradicionales, café de olla y pan de dulce. Una experiencia gastronómica llena de calidez.",
    siteName: "El Búho Restaurante",
  },
  twitter: {
    card: "summary_large_image",
    title: "El Búho Restaurante — Desayunos Tradicionales en Toluca",
    description:
      "Chilaquiles artesanales, café de olla y ambiente familiar. Calle Morelos 121, Capultitlán, Toluca.",
  },
};

export default function BuhoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={playfair.variable}>
      <style>{`
        body { background-color: #faf6f0 !important; color: #2c1810 !important; }
      `}</style>
      {children}
    </div>
  );
}
