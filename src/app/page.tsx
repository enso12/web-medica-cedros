import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { TerminalAbout } from "@/components/TerminalAbout";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <BentoGrid />
      <TerminalAbout />
      <Footer />
    </main>
  );
}
