import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Products } from "@/components/products";
import { DatelarLabs } from "@/components/datelar-labs";
import { MissionVision } from "@/components/mission-vision";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { SmoothSectionSnap } from "@/components/smooth-section-snap";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-[#fafafa] dark:bg-[#0a0a0a] text-neutral-900 dark:text-neutral-100 selection:bg-neutral-900 selection:text-neutral-50 dark:selection:bg-neutral-100 dark:selection:text-neutral-900 transition-colors duration-200">
      <SmoothSectionSnap />
      {/* Top Starlink-style Minimalist Navbar */}
      <Navbar />

      {/* Main Full-Width Content */}
      <main className="w-full flex flex-col">
        {/* 1. Full-Screen Immersive Hero */}
        <Hero />

        {/* 2. Core Chapter Products (SENTNLDRIVE, Accesos QR, Hardware IoT) */}
        <Products />

        {/* 3. Datelar Labs */}
        <DatelarLabs />

        {/* 4. Misión & Visión */}
        <MissionVision />

        {/* 5. Formulario de Contacto & Cotizaciones */}
        <ContactSection />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}
