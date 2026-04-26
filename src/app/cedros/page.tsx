import { CedrosNav } from "@/components/cedros/CedrosNav";
import { CedrosHero } from "@/components/cedros/CedrosHero";
import { CedrosEspecialidades } from "@/components/cedros/CedrosEspecialidades";
import { CedrosServicios } from "@/components/cedros/CedrosServicios";
import { CedrosUbicacion } from "@/components/cedros/CedrosUbicacion";
import { CedrosFooter } from "@/components/cedros/CedrosFooter";
import { WhatsAppButtonCedros } from "@/components/cedros/WhatsAppButtonCedros";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Clínica de Especialidades Médicas Los Cedros",
  alternateName: "Clínica Los Cedros",
  description:
    "Clínica médica especializada en Toluca, Estado de México. Medicina Interna, Infectología, Nefrología, Vacunación para adultos e infantil, control de Diabetes e Hipertensión. Urgencias 24 horas.",
  url: "https://enso12.github.io/portfolio-erick-omg/cedros/",
  telephone: "+52-722-123-4567",
  medicalSpecialty: [
    "Internal Medicine",
    "Infectious Disease",
    "Nephrology",
    "Vaccinology",
    "Endocrinology",
  ],
  availableService: [
    { "@type": "MedicalTherapy", name: "Medicina Interna" },
    { "@type": "MedicalTherapy", name: "Infectología" },
    { "@type": "MedicalTherapy", name: "Nefrología" },
    { "@type": "MedicalTherapy", name: "Vacunación adultos e infantil" },
    { "@type": "MedicalTherapy", name: "Control de Diabetes Mellitus" },
    { "@type": "MedicalTherapy", name: "Control de Hipertensión Arterial" },
    { "@type": "MedicalTherapy", name: "Urgencias 24 horas" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Eduardo González y Pichardo 1910-2B",
    addressLocality: "Toluca",
    addressRegion: "Estado de México",
    postalCode: "50150",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.28,
    longitude: -99.67,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "15:00",
    },
  ],
  hasMap: "https://maps.google.com/?q=Calle+Eduardo+Gonz%C3%A1lez+y+Pichardo+1910-2B+Ocho+Cedros+Toluca",
  keywords:
    "clínica médica Toluca, urgencias 24 horas Toluca, medicina interna Toluca, nefrología Toluca, infectología Toluca, vacunación Toluca, control diabetes Toluca, Ocho Cedros Toluca",
};

export default function CedrosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CedrosNav />
      <main>
        <CedrosHero />
        <CedrosEspecialidades />
        <CedrosServicios />
        <CedrosUbicacion />
      </main>
      <CedrosFooter />
      <WhatsAppButtonCedros />
    </>
  );
}
