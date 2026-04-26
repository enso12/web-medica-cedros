import { DentalNav } from "@/components/dental/DentalNav";
import { DentalHero } from "@/components/dental/DentalHero";
import { DentalServicios } from "@/components/dental/DentalServicios";
import { DentalCita } from "@/components/dental/DentalCita";
import { DentalPrivacidad } from "@/components/dental/DentalPrivacidad";
import { DentalFAQ } from "@/components/dental/DentalFAQ";
import { DentalContacto } from "@/components/dental/DentalContacto";
import { DentalFooter } from "@/components/dental/DentalFooter";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Clínica Dental Metepec",
  alternateName: "Clínica Dental Metepec — Expertos en Estética & Salud",
  description:
    "Clínica dental especializada en Metepec, Estado de México. Ortodoncia invisible, implantes dentales, blanqueamiento profesional y odontología pediátrica con tecnología de diagnóstico digital.",
  url: "https://enso12.github.io/portfolio-erick-omg/dental/",
  telephone: "+52-722-123-4567",
  medicalSpecialty: [
    "Orthodontics",
    "Implantology",
    "Teeth Whitening",
    "Pediatric Dentistry",
  ],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Tecnológico s/n",
    addressLocality: "Metepec",
    addressRegion: "Estado de México",
    postalCode: "52140",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.2565,
    longitude: -99.5961,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "15:00",
    },
  ],
  hasMap: "https://maps.google.com/?q=Metepec+Estado+de+Mexico",
  sameAs: [],
};

export default function DentalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DentalNav />
      <main>
        <DentalHero />
        <DentalServicios />
        <DentalCita />
        <DentalPrivacidad />
        <DentalFAQ />
        <DentalContacto />
      </main>
      <DentalFooter />
    </>
  );
}
