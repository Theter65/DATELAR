"use client";

import { useState } from "react";
import { Compass } from "lucide-react";
import { BackgroundSlideshow } from "./background-slideshow";
import { SectionScrollCue } from "./section-scroll-cue";

const VISION_IMAGES = [
  "/backgrounds/hero-tech-alt.jpg",
  "/backgrounds/labs-software-alt.jpg",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
];

export function MissionVision() {
  const [activeTab, setActiveTab] = useState<"mision" | "vision">("mision");

  return (
    <section
      id="mision"
      className="relative isolate scroll-mt-16 snap-start flex min-h-[calc(100dvh-4rem)] w-full flex-col justify-end lg:justify-between px-4 sm:px-6 md:px-12 pt-10 pb-6 lg:py-12 starlink-border-t overflow-hidden"
    >
      <BackgroundSlideshow
        images={VISION_IMAGES}
        direction="left"
        speedSeconds={110}
        overlayClassName="lg:bg-gradient-to-r lg:from-white lg:from-0% lg:via-white lg:via-55% lg:to-white/25 lg:to-100% dark:lg:from-black dark:lg:from-0% dark:lg:via-black/95 dark:lg:via-55% dark:lg:to-black/40 dark:lg:to-100%"
        mobileOverlayClassName="bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.22)_38%,rgba(255,255,255,0.88)_60%,rgba(255,255,255,0.97)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.30)_42%,rgba(0,0,0,0.82)_65%,rgba(0,0,0,0.96)_100%)]"
      />

      <div className="hidden lg:block" />

      <div className="relative z-10 w-full space-y-5 lg:space-y-12">
        <div className="space-y-3 sm:space-y-4">
          <span className="hidden lg:inline-block text-[11px] font-semibold tracking-[0.25em] text-neutral-500 dark:text-neutral-400 uppercase">
            05 &middot; Dirección Estratégica
          </span>

          <div className="flex items-center gap-3">
            <Compass className="h-8 w-8 sm:h-10 sm:w-10 text-neutral-900 dark:text-white shrink-0" />
            <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl">
              MISIÓN &amp; VISIÓN
            </h2>
          </div>
        </div>

        {/* Vista Móvil (< lg): Selector compacto estilo Starlink dejando lucir la fotografía superior */}
        <div className="lg:hidden space-y-3.5">
          <div className="border border-neutral-200 dark:border-white/15 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm p-4 shadow-sm space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-neutral-500 dark:text-neutral-400 uppercase">
              {activeTab === "mision" ? "PROPÓSITO // MISIÓN" : "PROYECCIÓN // VISIÓN"}
            </span>
            <p className="text-sm leading-relaxed font-light text-neutral-900 dark:text-white">
              {activeTab === "mision" ? (
                <>
                  “Diseñar, integrar y desplegar soluciones de{" "}
                  <span className="font-medium">hardware IoT y software</span> que transformen datos
                  en decisiones operativas eficientes.”
                </>
              ) : (
                <>
                  “Consolidarnos como el referente en soluciones de seguridad, rastreo y control de
                  accesos, reconocidos por la confiabilidad de nuestros servicios y la satisfacción
                  de nuestros clientes.”
                </>
              )}
            </p>
          </div>

          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab("mision")}
              className={`min-h-[40px] px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase border transition cursor-pointer ${
                activeTab === "mision"
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-neutral-300 dark:border-white/30 bg-white/90 dark:bg-neutral-950/90 text-neutral-900 dark:text-white"
              }`}
            >
              MISIÓN
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("vision")}
              className={`min-h-[40px] px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase border transition cursor-pointer ${
                activeTab === "vision"
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-neutral-300 dark:border-white/30 bg-white/90 dark:bg-neutral-950/90 text-neutral-900 dark:text-white"
              }`}
            >
              VISIÓN
            </button>
          </div>
        </div>

        {/* Vista Escritorio (lg+): Ambas tarjetas lado a lado */}
        <div className="hidden lg:grid gap-8 lg:grid-cols-2">
          <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-10 space-y-4 shadow-sm">
            <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase">
              PROPÓSITO // MISIÓN
            </span>
            <p className="text-2xl lg:text-3xl font-light text-neutral-900 dark:text-white leading-snug">
              “Diseñar, integrar y desplegar soluciones de <span className="font-medium text-neutral-900 dark:text-white">hardware IoT y software</span> que transformen datos en decisiones operativas eficientes.”
            </p>
          </div>

          <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-10 space-y-4 shadow-sm">
            <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase">
              PROYECCIÓN // VISIÓN
            </span>
            <p className="text-2xl lg:text-3xl font-light text-neutral-900 dark:text-white leading-snug">
              “Consolidarnos como el referente en soluciones de seguridad, rastreo y control de accesos, reconocidos por la confiabilidad de nuestros servicios y la satisfacción de nuestros clientes.”
            </p>
          </div>
        </div>
      </div>

      <SectionScrollCue href="#contacto" />
    </section>
  );
}
