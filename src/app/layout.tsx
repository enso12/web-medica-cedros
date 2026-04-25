import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ERICK OMG — Software Engineering & Cybersecurity",
  description:
    "Portfolio de Erick Uriel Vázquez Flores. Estudiante de Ingeniería de Software y entusiasta de la Ciberseguridad en Toluca, México. Especializado en automatización técnica, desarrollo web y scripting.",
  keywords: [
    "Erick Vázquez",
    "ERICK OMG",
    "Software Engineering",
    "Cybersecurity",
    "Portfolio",
    "Next.js",
    "Python",
    "Toluca",
    "México",
  ],
  authors: [{ name: "Erick Uriel Vázquez Flores" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "ERICK OMG — Software Engineering & Cybersecurity",
    description:
      "Estudiante de Ingeniería de Software y entusiasta de la Ciberseguridad. Automatización técnica, desarrollo web moderno y scripting.",
    siteName: "ERICK OMG Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "ERICK OMG — Software Engineering & Cybersecurity",
    description:
      "Estudiante de Ingeniería de Software y entusiasta de la Ciberseguridad. Automatización técnica, desarrollo web moderno y scripting.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-black text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
