import { PapillonNav } from "@/components/papillon/PapillonNav";
import { PapillonHero } from "@/components/papillon/PapillonHero";
import { PapillonMenu } from "@/components/papillon/PapillonMenu";
import { PapillonGallery } from "@/components/papillon/PapillonGallery";
import { PapillonNosotros } from "@/components/papillon/PapillonNosotros";
import { PapillonContacto } from "@/components/papillon/PapillonContacto";
import { PapillonFooter } from "@/components/papillon/PapillonFooter";
import { WhatsAppButtonPapillon } from "@/components/papillon/WhatsAppButtonPapillon";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Papillon Bistro & Crepas",
  description:
    "Crepas artesanales, café de especialidad y repostería fina en el corazón de Toluca de Lerdo. Tradición francesa desde 2009.",
  url: "https://enso12.github.io/portfolio-erick-omg/papillon/",
  telephone: "+52-722-123-4567",
  servesCuisine: ["Francesa", "Crepas", "Café de especialidad", "Repostería"],
  priceRange: "$$",
  foundingDate: "2009",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Paseo Colón s/n",
    addressLocality: "Toluca de Lerdo",
    addressRegion: "Estado de México",
    postalCode: "50000",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.2926,
    longitude: -99.6558,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "20:00",
    },
  ],
  hasMenu: "https://enso12.github.io/portfolio-erick-omg/papillon/#menu",
  sameAs: [
    "https://instagram.com/papillon_toluca",
    "https://facebook.com/papillonbistro",
  ],
};

export default function PapillonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PapillonNav />
      <main>
        <PapillonHero />
        <PapillonMenu />
        <PapillonGallery />
        <PapillonNosotros />
        <PapillonContacto />
      </main>
      <PapillonFooter />
      <WhatsAppButtonPapillon />
    </>
  );
}
