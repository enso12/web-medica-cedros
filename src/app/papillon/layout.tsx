import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Papillon Bistro & Crepas — Toluca | Crepería Gourmet & Café de Autor",
  description:
    "El arte de la crepa en el corazón de Toluca. Crepas dulces y saladas premium, café de especialidad y repostería fina. Paseo Colón, Centro de Toluca, Estado de México.",
  keywords: [
    "Papillon Toluca",
    "crepas Toluca",
    "crepería Toluca",
    "café especialidad Toluca",
    "bistro Toluca",
    "restaurante francés Toluca",
    "crepes gourmet Toluca",
    "café de autor Estado de México",
    "repostería fina Toluca",
    "Paseo Colón Toluca",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "Papillon Bistro & Crepas — Toluca",
    description:
      "Crepas artesanales, café de especialidad y repostería fina en el corazón de Toluca. Una experiencia gourmet con 15 años de tradición.",
    siteName: "Papillon Bistro & Crepas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Papillon Bistro & Crepas — Toluca",
    description:
      "Crepas artesanales, café de especialidad y repostería fina. Paseo Colón, Centro de Toluca.",
  },
};

export default function PapillonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={playfair.variable}>
      <style>{`
        body { background-color: #faf7f2 !important; color: #1a1207 !important; }
      `}</style>
      {children}
    </div>
  );
}
