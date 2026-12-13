"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Cpu, X } from "lucide-react";
import { APP_LINKS } from "@/config/links";
import { BackgroundSlideshow } from "./background-slideshow";
import { BrandLogo } from "./brand-logo";

const HERO_IMAGES = [
  "/backgrounds/hero-tech.jpg",
  "/backgrounds/hero-tech-alt.jpg",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80",
];

type HeroCardKey = "sentnldrive" | "access" | "hardware" | "labs";

const HERO_ITEMS: {
  key: HeroCardKey;
  title: string;
  desc: string;
  href: string;
  cta: string;
}[] = [
  {
    key: "sentnldrive",
    title: "SENTNLDRIVE",
    desc: "Monitoreo GPS en tiempo real, eventos de riesgo y control de flotas.",
    href: APP_LINKS.sentnldrive,
    cta: "Ir a SENTNLDRIVE",
  },
  {
    key: "access",
    title: "Datelar Access",
    desc: "Control de accesos sin colas, boletos QR infalsificables y aforo en vivo.",
    href: APP_LINKS.access,
    cta: "Ir a Datelar Access",
  },
  {
    key: "hardware",
    title: "Equipos a Medida",
    desc: "Diseño e integración de hardware IoT y automatización industrial.",
    href: "#hardware-iot",
    cta: "Ver Hardware & IoT",
  },
  {
    key: "labs",
    title: "Datelar Labs",
    desc: "Software, plataformas digitales y utilidades prácticas de ingeniería.",
    href: "#datelar-labs",
    cta: "Ver Datelar Labs",
  },
];

function ItemIcon({ itemKey }: { itemKey: HeroCardKey }) {
  if (itemKey === "sentnldrive") {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/brand/sentnldrive-logo.webp"
        alt="SENTNLDRIVE"
        className="h-5 w-5 object-contain shrink-0"
      />
    );
  }
  if (itemKey === "access") {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/datelar-access/datelar-access-icon-dark.svg"
          alt="Datelar Access"
          className="h-5 w-5 object-contain shrink-0 dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/datelar-access/datelar-access-icon-white.svg"
          alt="Datelar Access"
          className="h-5 w-5 object-contain shrink-0 hidden dark:block"
        />
      </>
    );
  }
  if (itemKey === "hardware") {
    return <Cpu className="h-5 w-5 text-neutral-900 dark:text-white shrink-0" />;
  }
  return <BrandLogo size={18} showText={false} />;
}

export function Hero() {
  const [selectedItem, setSelectedItem] = useState<HeroCardKey | null>(null);
  const activeDetail = HERO_ITEMS.find((item) => item.key === selectedItem) || null;

  return (
    <section className="relative isolate snap-start flex min-h-[100dvh] w-full flex-col justify-between pt-20 sm:pt-28 pb-6 sm:pb-12 px-4 sm:px-6 md:px-12 overflow-hidden">
      {/* Fondo dinámico en PC / imagen vertical nítida en móvil */}
      <BackgroundSlideshow
        images={HERO_IMAGES}
        direction="right"
        speedSeconds={110}
        overlayClassName="lg:bg-gradient-to-r lg:from-white lg:from-0% lg:via-white lg:via-55% lg:to-white/20 lg:to-100% dark:lg:from-black dark:lg:from-0% dark:lg:via-black/95 dark:lg:via-55% dark:lg:to-black/35 dark:lg:to-100%"
        mobileOverlayClassName="bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.28)_34%,rgba(255,255,255,0.90)_56%,rgba(255,255,255,0.97)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.32)_36%,rgba(0,0,0,0.85)_60%,rgba(0,0,0,0.96)_100%)]"
      />

      {/* Top spacing: en móvil deja respirar la fotografía vertical */}
      <div className="w-full min-h-[20vh] lg:min-h-0" />

      {/* Bloque principal Hero */}
      <div className="relative z-10 max-w-4xl space-y-4 sm:space-y-6">
        <h1 className="text-[1.85rem] leading-[1.1] font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-7xl lg:leading-[1.05]">
          Hardware y plataformas digitales.
        </h1>

        <p className="max-w-xl text-sm sm:text-base text-neutral-700 dark:text-neutral-200 font-normal leading-relaxed">
          Telemetría vehicular, validación de acceso y automatización industrial.
        </p>

        {/* En móvil alineado a la derecha y compacto; en PC alineado a la izquierda */}
        <div className="flex justify-end lg:justify-start pt-1 sm:pt-4">
          <a
            href="#contacto"
            className="w-auto min-h-[42px] sm:min-h-[46px] inline-flex items-center justify-center border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-6 sm:px-8 py-2.5 sm:py-3 text-xs font-semibold tracking-[0.18em] transition uppercase"
          >
            CONTACTO
          </a>
        </div>
      </div>

      {/* Barra inferior: En móvil solo iconos + nombres interactivos; en PC vista completa */}
      <div className="relative z-10 w-full pt-6 sm:pt-16">
        {/* Vista Móvil (< lg): Nombres con icono oficial y mini cuadro informativo al tocar */}
        <div className="lg:hidden space-y-3 starlink-border-t pt-4">
          {activeDetail && (
            <div className="border border-neutral-200 dark:border-white/20 bg-white/95 dark:bg-neutral-950/95 p-3.5 shadow-lg space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ItemIcon itemKey={activeDetail.key} />
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                    {activeDetail.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Cerrar detalle"
                  className="p-1 text-neutral-500 hover:text-black dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {activeDetail.desc}
              </p>
              <div className="flex justify-end">
                <a
                  href={activeDetail.href}
                  className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-900 dark:text-white hover:underline"
                >
                  <span>{activeDetail.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            {HERO_ITEMS.map((item) => {
              const isSelected = selectedItem === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedItem(isSelected ? null : item.key)}
                  className={`min-h-[44px] px-3 py-2.5 border text-left flex items-center gap-2.5 transition cursor-pointer ${
                    isSelected
                      ? "border-neutral-900 bg-white dark:border-white dark:bg-neutral-900"
                      : "border-neutral-200/80 dark:border-white/15 bg-white/80 dark:bg-neutral-950/80"
                  }`}
                >
                  <ItemIcon itemKey={item.key} />
                  <span className="text-xs font-medium text-neutral-900 dark:text-white leading-tight truncate">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vista Escritorio (lg+): Misma barra limpia de 4 columnas con iconos */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6 starlink-border-t pt-8">
          <a href={APP_LINKS.sentnldrive} className="block group transition">
            <div className="flex items-center gap-2.5 mt-1">
              <ItemIcon itemKey="sentnldrive" />
              <div className="text-xl font-medium text-neutral-900 dark:text-white group-hover:text-black dark:group-hover:text-neutral-300 transition">
                SENTNLDRIVE
              </div>
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5">
              Monitoreo GPS &amp; eventos de riesgo
            </div>
          </a>

          <a href={APP_LINKS.access} className="block group transition">
            <div className="flex items-center gap-2.5 mt-1">
              <ItemIcon itemKey="access" />
              <div className="text-xl font-medium text-neutral-900 dark:text-white group-hover:text-black dark:group-hover:text-neutral-300 transition">
                Datelar Access
              </div>
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5">
              Entradas seguras sin colas
            </div>
          </a>

          <a href="#hardware-iot" className="block group transition">
            <div className="flex items-center gap-2.5 mt-1">
              <ItemIcon itemKey="hardware" />
              <div className="text-xl font-medium text-neutral-900 dark:text-white group-hover:text-black dark:group-hover:text-neutral-300 transition">
                Equipos a Medida
              </div>
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5">
              Monitoreo &amp; automatización
            </div>
          </a>

          <a href="#datelar-labs" className="block group transition">
            <div className="flex items-center gap-2.5 mt-1">
              <ItemIcon itemKey="labs" />
              <div className="text-xl font-medium text-neutral-900 dark:text-white group-hover:text-black dark:group-hover:text-neutral-300 transition">
                Datelar Labs
              </div>
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5">
              Software &amp; utilidades prácticas
            </div>
          </a>
        </div>

        <div className="flex justify-center pt-5 sm:pt-8">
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
