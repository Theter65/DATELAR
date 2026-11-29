import { ArrowDown } from "lucide-react";
import { APP_LINKS } from "@/config/links";
import { BackgroundSlideshow } from "./background-slideshow";

const HERO_IMAGES = [
  "/backgrounds/hero-tech.jpg",
  "/backgrounds/hero-tech-alt.jpg",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80",
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] w-full flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 md:px-12 overflow-hidden">
      {/* Fondo dinámico deslizándose hacia la derecha */}
      <BackgroundSlideshow
        images={HERO_IMAGES}
        direction="right"
        speedSeconds={110}
        overlayClassName="bg-gradient-to-b from-white/95 via-white/90 to-white/85 lg:bg-gradient-to-r lg:from-white lg:from-0% lg:via-white lg:via-55% lg:to-white/20 lg:to-100% dark:from-black/95 dark:via-black/88 dark:to-black/82 dark:lg:from-black dark:lg:from-0% dark:lg:via-black/92 dark:lg:via-55% dark:lg:to-black/35 dark:lg:to-100%"
      />

      {/* Top spacing */}
      <div className="w-full" />

      {/* Center / Main Hero Block */}
      <div className="relative z-10 max-w-4xl space-y-5 sm:space-y-6">
        <h1 className="text-[2rem] leading-[1.1] font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-7xl lg:leading-[1.05]">
          Hardware y plataformas digitales de alta confiabilidad.
        </h1>

        <p className="max-w-xl text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed">
          Telemetría vehicular satelital, validación de accesos sin colas y automatización industrial a medida.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
          <a
            href={APP_LINKS.sentnldrive}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-6 sm:px-7 py-3 text-xs font-semibold tracking-[0.18em] transition uppercase"
          >
            INGRESAR A SENTNLDRIVE &rarr;
          </a>
          <a
            href="#contacto"
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center border border-neutral-300 dark:border-white/30 text-neutral-900 dark:text-white bg-white/95 hover:bg-white dark:bg-neutral-900/80 dark:hover:bg-neutral-800 backdrop-blur-sm px-6 sm:px-7 py-3 text-xs font-semibold tracking-[0.18em] transition uppercase"
          >
            CONTACTO
          </a>
        </div>
      </div>

      {/* Bottom Minimal Specs / Status Bar (Starlink style) */}
      <div className="relative z-10 w-full pt-12 sm:pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6 sm:gap-6 starlink-border-t pt-6 sm:pt-8">
          <a href={APP_LINKS.sentnldrive} className="block group transition">
            <div className="text-[10px] sm:text-xs font-medium tracking-[0.1em] sm:tracking-[0.15em] text-neutral-500 uppercase group-hover:text-black dark:group-hover:text-neutral-300 transition min-h-[2rem] sm:min-h-0 flex items-start">
              Telemetría [BETA] &rarr;
            </div>
            <div className="text-lg sm:text-xl font-medium text-neutral-900 dark:text-white mt-1 group-hover:text-black dark:group-hover:text-neutral-300 transition">SENTNLDRIVE</div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Monitoreo GPS & eventos de riesgo</div>
          </a>

          <a href={APP_LINKS.access} className="block group transition">
            <div className="text-[10px] sm:text-xs font-medium tracking-[0.1em] sm:tracking-[0.15em] text-neutral-500 uppercase group-hover:text-black dark:group-hover:text-neutral-300 transition min-h-[2rem] sm:min-h-0 flex items-start">
              Control de Accesos &rarr;
            </div>
            <div className="text-lg sm:text-xl font-medium text-neutral-900 dark:text-white mt-1 group-hover:text-black dark:group-hover:text-neutral-300 transition">Datelar Access</div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Entradas seguras sin colas</div>
          </a>

          <div>
            <div className="text-[10px] sm:text-xs font-medium tracking-[0.1em] sm:tracking-[0.15em] text-neutral-500 uppercase min-h-[2rem] sm:min-h-0 flex items-start">
              Dispositivos
            </div>
            <div className="text-lg sm:text-xl font-medium text-neutral-900 dark:text-white mt-1">Equipos a Medida</div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Monitoreo & automatización</div>
          </div>

          <div>
            <div className="text-[10px] sm:text-xs font-medium tracking-[0.1em] sm:tracking-[0.15em] text-neutral-500 uppercase min-h-[2rem] sm:min-h-0 flex items-start">
              Innovación
            </div>
            <div className="text-lg sm:text-xl font-medium text-neutral-900 dark:text-white mt-1">Datelar Labs</div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Software & utilidades prácticas</div>
          </div>
        </div>

        <div className="flex justify-center pt-6 sm:pt-8">
          <a
            href="#sentnldrive"
            className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.25em] text-neutral-800 dark:text-neutral-200 bg-white/85 dark:bg-neutral-900/85 border border-neutral-200 dark:border-white/15 px-4 py-2 rounded-full backdrop-blur-sm hover:text-black dark:hover:text-white uppercase transition"
          >
            <span>DESPLAZAR</span>
            <ArrowDown className="h-3 w-3 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
