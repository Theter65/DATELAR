"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Code2, X, ExternalLink, ShieldCheck, Music, Radio, Terminal, LayoutGrid } from "lucide-react";
import { APP_LINKS } from "@/config/links";
import { BackgroundSlideshow } from "./background-slideshow";
import { BrandLogo } from "./brand-logo";
import { AppScreenshotGallery, type AppScreenshotItem } from "./app-screenshot-gallery";

const LABS_IMAGES = [
  "/backgrounds/labs-software.jpg",
  "/backgrounds/labs-software-alt.jpg",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80", // Código fuente e ingeniería de software
  "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1600&q=80", // Interfaces móviles y diseño de apps
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=80", // Audio, música y espectro sonoro
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80", // Redes de datos y telecomunicaciones
];

interface LabProject {
  id: string;
  title: string;
  category: string;
  desc: string;
  tag: string;
  authorTag: string;
  icon: any;
  details: {
    subtitle: string;
    description: string;
    features: string[];
    link?: string;
    linkText?: string;
    gallery?: AppScreenshotItem[];
  };
}

export function DatelarLabs() {
  const [selectedProject, setSelectedProject] = useState<LabProject | null>(null);
  const [showProductsMobile, setShowProductsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const projects: LabProject[] = [
    {
      id: "access",
      title: "DATELAR ACCESS",
      category: "PRODUCTO DE DATELAR LABS",
      desc: "Control de acceso digital y boletería infalsificable para eventos e instituciones.",
      tag: "PLATAFORMA",
      authorTag: "PRODUCTO DE DATELAR LABS",
      icon: ShieldCheck,
      details: {
        subtitle: "Sistema de Control de Accesos y Aforo en Tiempo Real",
        description:
          "Plataforma completa de emisión de entradas digitales con código QR único, validación instantánea en puertas y funcionamiento offline garantizado.",
        features: [
          "Validación instantánea en menos de 1 segundo",
          "Boletos infalsificables con bloqueo anti-reventa",
          "Modo offline para eventos en zonas sin internet",
          "Soporte para QR, reconocimiento facial, huella y NFC",
        ],
        link: APP_LINKS.access,
        linkText: "Ingresar al Portal de Datelar Access",
      },
    },
    {
      id: "music-muv",
      title: "MUSIC MUV",
      category: "DATELAR LABS // AUDIO",
      desc: "Reproductor de música nativo de alto rendimiento, sin publicidad y mínimo consumo de batería.",
      tag: "APLICACIÓN MÓVIL",
      authorTag: "DATELAR LABS",
      icon: Music,
      details: {
        subtitle: "Reproductor de Audio Ligero y de Alta Fidelidad",
        description:
          "Aplicación desarrollada en Flutter orientada a la experiencia de usuario: reproducción de audio local en alta resolución, interfaz moderna y cero anuncios comerciales.",
        features: [
          "Sin publicidad ni interrupciones",
          "Ecualizador avanzado y soporte multiformato (FLAC, MP3, WAV)",
          "Bajo consumo de batería y memoria",
          "Diseño minimalista y navegación fluida",
        ],
        link: "https://github.com/Theter65/MusicMuv",
        linkText: "Ver Proyecto en GitHub",
        gallery: [
          { src: "/apps/music-muv/1.jpg", label: "Biblioteca" },
          { src: "/apps/music-muv/2.jpg", label: "Reproductor" },
          { src: "/apps/music-muv/3.jpg", label: "Espectrograma FLAC" },
        ],
      },
    },
    {
      id: "nexred",
      title: "NEXRED",
      category: "DATELAR LABS // TELECOMUNICACIONES",
      desc: "Suite de diagnóstico y análisis de red móvil, espectrograma WiFi y utilidades técnicas en campo.",
      tag: "INGENIERÍA",
      authorTag: "DATELAR LABS",
      icon: Radio,
      details: {
        subtitle: "Suite de Diagnóstico & Análisis de Red",
        description:
          "Aplicación técnica desarrollada por Datelar Labs para diagnóstico de redes WiFi y telefonía celular, telemetría IP, espectrograma de canales y pruebas en campo.",
        features: [
          "Diagnóstico WiFi, direccionamiento IP, DNS y telemetría de enlace",
          "Espectrograma de canales WiFi (2.4 / 5 GHz) y cámara AR (HUD)",
          "Telefonía celular (5G/4G, celda, RSRP), Speed Test y Wake-on-LAN",
          "Historial de snapshots técnicos, WHOIS y consulta ASN",
        ],
        gallery: [
          { src: "/apps/nexred/1.jpg", label: "Telemetría WiFi" },
          { src: "/apps/nexred/2.jpg", label: "Diagnóstico IP" },
          { src: "/apps/nexred/3.jpg", label: "Configuración" },
          { src: "/apps/nexred/4.jpg", label: "Herramientas" },
        ],
      },
    },
    {
      id: "embedded-scripts",
      title: "EMBEDDED DEV SCRIPTS",
      category: "DATELAR LABS // DISPOSITIVOS & SENSORES",
      desc: "Scripts de diagnóstico y verificación de sensores para hardware antes de despliegue en campo.",
      tag: "HERRAMIENTAS",
      authorTag: "DATELAR LABS",
      icon: Terminal,
      details: {
        subtitle: "Automatización & Testing para Hardware Embebido",
        description:
          "Colección de utilidades en Python y C++ para diagnóstico de comunicación serial, sensores I2C/SPI y telemetría por MQTT en Raspberry Pi y ESP32.",
        features: [
          "Verificación automática de lectura de sensores",
          "Clientes de prueba para brokers MQTT y WebSockets",
          "Simulación de condiciones de fallo y watchdog",
          "Base de pruebas para dispositivos SENTNLDRIVE",
        ],
      },
    },
  ];

  return (
    <section
      id="datelar-labs"
      className="relative isolate scroll-mt-16 snap-start flex min-h-[calc(100dvh-4rem)] w-full flex-col justify-end lg:justify-center px-4 sm:px-6 md:px-12 pt-8 pb-8 lg:py-12 starlink-border-t overflow-hidden"
    >
      {/* Fondo dinámico en PC / imagen vertical nítida estilo Starlink en móvil */}
      <BackgroundSlideshow
        images={LABS_IMAGES}
        direction="right"
        speedSeconds={110}
        overlayClassName="lg:bg-gradient-to-b lg:from-white/80 lg:via-white/70 lg:via-50% lg:to-white/75 dark:lg:from-black/80 dark:lg:via-black/65 dark:lg:via-50% dark:lg:to-black/75"
        mobileOverlayClassName="bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.22)_38%,rgba(255,255,255,0.88)_60%,rgba(255,255,255,0.97)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.30)_42%,rgba(0,0,0,0.82)_65%,rgba(0,0,0,0.96)_100%)]"
      />

      <div className="relative z-10 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-4 lg:pb-12">
          <div className="space-y-3 sm:space-y-4 max-w-2xl">
            <span className="hidden lg:inline-block text-xs lg:text-[13px] font-semibold tracking-[0.22em] text-neutral-500 dark:text-neutral-400 uppercase">
              04 &middot; Innovación &amp; Software
            </span>

            <div className="flex items-center gap-3">
              <BrandLogo size={32} showText={false} />
              <h2 className="text-[2.1rem] leading-[1.06] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-5xl lg:text-[4rem]">
                DATELAR LABS
              </h2>
            </div>

            <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed">
              Laboratorio de innovación tecnológica de Datelar. Desarrollamos plataformas y utilidades digitales orientadas a resolver necesidades operativas.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 w-full lg:w-auto pt-1 lg:pt-0">
            <button
              type="button"
              onClick={() => setShowProductsMobile((v) => !v)}
              className="lg:hidden min-h-[42px] inline-flex items-center gap-1.5 border border-neutral-300 dark:border-white/30 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-neutral-900 dark:text-white uppercase cursor-pointer"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{showProductsMobile ? "OCULTAR PRODUCTOS" : "MOSTRAR PRODUCTOS"}</span>
            </button>

            <a
              href="#contacto"
              className="min-h-[42px] lg:min-h-[46px] inline-flex items-center justify-center gap-2 border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 py-2.5 text-[11px] lg:text-xs font-semibold tracking-[0.15em] transition uppercase"
            >
              <Code2 className="h-4 w-4" />
              <span>SOLICITAR INFORMACIÓN</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Grid de Proyectos: visible siempre en PC; en móvil al pulsar "MOSTRAR PRODUCTOS" */}
        <div
          className={`${
            showProductsMobile ? "grid" : "hidden lg:grid"
          } grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-6 pt-4 lg:pt-0`}
        >
          {projects.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-6 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-white/20 transition shadow-sm group"
              >
                <div className="space-y-2.5 sm:space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-neutral-500 tracking-wider">
                    <span className="truncate">{item.category}</span>
                    <span className="text-neutral-700 dark:text-neutral-400 border border-neutral-200 dark:border-white/10 px-1.5 py-0.5 bg-neutral-50 dark:bg-white/5 whitespace-nowrap">
                      {item.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Icon className="h-5 w-5 text-neutral-700 dark:text-white/70 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition shrink-0" />
                    <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 mt-3.5 sm:mt-5 border-t border-neutral-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="hidden sm:inline text-neutral-500 text-[10px] uppercase">{item.authorTag}</span>
                  <span className="sm:hidden text-neutral-500 text-[10px] uppercase">DATELAR LABS</span>

                  {item.id === "access" ? (
                    <a
                      href={APP_LINKS.access}
                      className="min-h-[44px] text-neutral-900 dark:text-white hover:underline transition inline-flex items-center gap-1 font-sans text-xs font-semibold"
                    >
                      <span>Abrir Portal</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <button
                      onClick={() => setSelectedProject(item)}
                      className="min-h-[44px] text-neutral-900 dark:text-white hover:underline transition inline-flex items-center gap-1 font-sans text-xs font-semibold"
                    >
                      <span>{item.details.gallery ? "Ver App y Detalles" : "Abrir Portal"}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Interactivo de Información del Portal */}
      {selectedProject &&
        mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Detalles de ${selectedProject.title}`}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className={`w-full ${
                selectedProject.details.gallery ? "max-w-3xl" : "max-w-xl"
              } max-h-[90dvh] overflow-y-auto border border-neutral-200 dark:border-white/20 bg-white dark:bg-neutral-950 p-5 sm:p-8 space-y-5 shadow-2xl relative`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-neutral-400 hover:text-black dark:hover:text-white transition"
                aria-label="Cerrar modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-1.5 pr-8">
                <div className="text-[11px] font-mono tracking-widest text-neutral-500 uppercase">
                  {selectedProject.category} &middot; {selectedProject.tag}
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">{selectedProject.title}</h3>
                <p className="text-xs sm:text-sm font-mono text-neutral-500 dark:text-neutral-400">{selectedProject.details.subtitle}</p>
              </div>

              <div className={selectedProject.details.gallery ? "grid gap-5 md:grid-cols-12 items-start" : "space-y-5"}>
                <div className={selectedProject.details.gallery ? "md:col-span-6 space-y-4" : "space-y-4"}>
                  <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans">
                    {selectedProject.details.description}
                  </p>

                  <div className="border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-black/60 p-4 space-y-2">
                    <div className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-white uppercase">
                      CARACTERÍSTICAS DEL SISTEMA
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
                      {selectedProject.details.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-neutral-900 dark:text-white font-semibold">&gt;</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {selectedProject.details.gallery && (
                  <div className="md:col-span-6">
                    <AppScreenshotGallery
                      title={selectedProject.title}
                      items={selectedProject.details.gallery}
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-neutral-200 dark:border-white/10">
                <span className="text-[10px] font-mono text-neutral-500 uppercase">
                  {selectedProject.authorTag}
                </span>

                <div className="flex items-center gap-3">
                  {selectedProject.details.link && (
                    <a
                      href={selectedProject.details.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-4 py-2 text-xs font-semibold transition uppercase"
                    >
                      <span>{selectedProject.details.linkText || "Ver Proyecto"}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="border border-neutral-300 dark:border-white/20 px-4 py-2 text-xs text-neutral-700 dark:text-neutral-300 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition uppercase font-mono"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
