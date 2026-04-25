import { AutolavadoHero } from "@/components/autolavado/AutolavadoHero";
import { AutolavadoServicios } from "@/components/autolavado/AutolavadoServicios";
import { AutolavadoTestimonios } from "@/components/autolavado/AutolavadoTestimonios";
import { AutolavadoFAQ } from "@/components/autolavado/AutolavadoFAQ";
import { AutolavadoContacto } from "@/components/autolavado/AutolavadoContacto";
import { AutolavadoFooter } from "@/components/autolavado/AutolavadoFooter";
import { WhatsAppButtonAutolavado } from "@/components/autolavado/WhatsAppButtonAutolavado";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  name: "Autolavado Marco",
  description:
    "Autolavado y detailing profesional en Capultitlán, Toluca. Lavado exterior, lavado de motor, pulido, encerado, cera cerámica y descontaminado de pintura.",
  url: "https://autolavadoMarco.mx",
  telephone: "+527221234567",
  priceRange: "$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Cuauhtémoc s/n",
    addressLocality: "Capultitlán",
    addressRegion: "Estado de México",
    postalCode: "50260",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.233,
    longitude: -99.703,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "16:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "280",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de Autolavado y Detailing",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Lavado Exterior Express" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Lavado de Motor a Detalle" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Limpieza de Vestiduras" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pulido y Encerado" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Descontaminado de Pintura" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cera Cerámica (Coating)" } },
    ],
  },
  areaServed: [
    { "@type": "City", name: "Toluca" },
    { "@type": "Place", name: "Capultitlán" },
    { "@type": "City", name: "Metepec" },
    { "@type": "City", name: "San Mateo Atenco" },
  ],
};

export default function AutolavadoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="bg-[#08080b]">
        <AutolavadoHero />
        <AutolavadoServicios />
        <AutolavadoTestimonios />
        <AutolavadoFAQ />
        <AutolavadoContacto />
        <AutolavadoFooter />
        <WhatsAppButtonAutolavado />
      </main>
    </>
  );
}
