import { GymHero } from "@/components/supercharged/GymHero";
import { GymServicios } from "@/components/supercharged/GymServicios";
import { GymTestimonios } from "@/components/supercharged/GymTestimonios";
import { GymPricing } from "@/components/supercharged/GymPricing";
import { GymFooter } from "@/components/supercharged/GymFooter";
import { WhatsAppButton } from "@/components/supercharged/WhatsAppButton";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Supercharged Fitness Center",
  description:
    "Gimnasio de alta gama en Toluca con musculación, CrossFit, cardio y nutrición deportiva.",
  url: "https://superchargedfitness.mx",
  telephone: "+527221234567",
  priceRange: "$499 - $1099 MXN/mes",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Blvd. Toluca Poniente 134",
    addressLocality: "Toluca de Lerdo",
    addressRegion: "Estado de México",
    postalCode: "50000",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.2826,
    longitude: -99.6557,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "05:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "06:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "16:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "340",
    bestRating: "5",
    worstRating: "1",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Musculación", value: true },
    { "@type": "LocationFeatureSpecification", name: "CrossFit", value: true },
    { "@type": "LocationFeatureSpecification", name: "Cardio", value: true },
    { "@type": "LocationFeatureSpecification", name: "Clases grupales", value: true },
    { "@type": "LocationFeatureSpecification", name: "Nutrición deportiva", value: true },
    { "@type": "LocationFeatureSpecification", name: "Estacionamiento", value: true },
  ],
  sameAs: [
    "https://www.facebook.com/superchargedfitnesstoluca",
    "https://www.instagram.com/superchargedfitness",
  ],
};

export default function SuperchargedPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="bg-[#060606]">
        <GymHero />
        <GymServicios />
        <GymTestimonios />
        <GymPricing />
        <GymFooter />
        <WhatsAppButton />
      </main>
    </>
  );
}
