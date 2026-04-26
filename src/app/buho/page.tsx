import { BuhoNav } from "@/components/buho/BuhoNav";
import { BuhoHero } from "@/components/buho/BuhoHero";
import { BuhoMenu } from "@/components/buho/BuhoMenu";
import { BuhoGaleria } from "@/components/buho/BuhoGaleria";
import { BuhoContacto } from "@/components/buho/BuhoContacto";
import { BuhoFooter } from "@/components/buho/BuhoFooter";
import { WhatsAppButtonBuho } from "@/components/buho/WhatsAppButtonBuho";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "El Búho Restaurante",
  description:
    "Desayunos tradicionales mexicanos en el corazón de Capultitlán, Toluca. Chilaquiles artesanales, café de olla, enchiladas y pan de dulce fresco cada mañana.",
  url: "https://enso12.github.io/portfolio-erick-omg/buho/",
  telephone: "+52-722-123-4567",
  servesCuisine: ["Mexicana", "Desayunos tradicionales", "Café de especialidad"],
  priceRange: "$",
  foundingDate: "2010",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Morelos 121",
    addressLocality: "Delegación Capultitlán",
    addressRegion: "Toluca, Estado de México",
    postalCode: "50230",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.2651,
    longitude: -99.7052,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "15:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "07:00",
      closes: "16:00",
    },
  ],
  hasMenu: "https://enso12.github.io/portfolio-erick-omg/buho/#menu",
  keywords: "desayunos Capultitlán, chilaquiles Toluca, café de olla, restaurante familiar Toluca",
};

export default function BuhoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BuhoNav />
      <main>
        <BuhoHero />
        <BuhoMenu />
        <BuhoGaleria />
        <BuhoContacto />
      </main>
      <BuhoFooter />
      <WhatsAppButtonBuho />
    </>
  );
}
