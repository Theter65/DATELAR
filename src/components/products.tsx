"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { APP_LINKS } from "@/config/links";
import { BackgroundSlideshow } from "./background-slideshow";
import { SentinelConsole } from "./sentinel-console";
import { AppScreenshotGallery } from "./app-screenshot-gallery";
import {
  MapPin,
  AlertTriangle,
  Wrench,
  Gauge,
  ScanFace,
  Fingerprint,
  QrCode,
  CreditCard,
  Cpu,
  Activity,
  Layers,
  ChevronDown,
  ChevronUp,
  Smartphone,
  X,
} from "lucide-react";

const SENTINEL_MOBILE_SCREENSHOTS = [
  { src: "/apps/sentnldrive/1.jpg", label: "Inicio & Ruta" },
  { src: "/apps/sentnldrive/2.jpg", label: "Mapa GPS" },
  { src: "/apps/sentnldrive/3.jpg", label: "Historial" },
  { src: "/apps/sentnldrive/4.jpg", label: "Ajustes" },
];

const SENTINEL_IMAGES = [
  "/backgrounds/sentnldrive-fleet.jpg",
  "/backgrounds/sentnldrive-fleet-alt.jpg",
  "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80",
];

const ACCESS_IMAGES = [
  "/backgrounds/access-events.jpg",
  "/backgrounds/access-events-alt.jpg",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
];

const HARDWARE_IMAGES = [
  "/backgrounds/hardware-iot.jpg",
  "/backgrounds/hardware-iot-alt.jpg",
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1600&q=80",
];

const ACCESS_METHODS = [
  { id: "facial", label: "Detección Facial", icon: ScanFace },
  { id: "huella", label: "Huella Digital", icon: Fingerprint },
  { id: "qr", label: "Código QR", icon: QrCode },
  { id: "nfc", label: "Tarjeta / NFC", icon: CreditCard },
];

export function Products() {
  const [showSentinelLive, setShowSentinelLive] = useState(false);
  const [showSentinelInfo, setShowSentinelInfo] = useState(false);
  const [showSentinelAppGallery, setShowSentinelAppGallery] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const [showAccessMethods, setShowAccessMethods] = useState(false);
  const [showHardwareCards, setShowHardwareCards] = useState(false);
  const [activeAccessStep, setActiveAccessStep] = useState(0);

  // Animación ligera para recorrer métodos de ingreso solo cuando el usuario abre el visor móvil
  useEffect(() => {
    if (!showAccessMethods) return;
    const timer = setInterval(() => {
      setActiveAccessStep((prev) => (prev + 1) % ACCESS_METHODS.length);
    }, 1500);
    return () => clearInterval(timer);
  }, [showAccessMethods]);

  return (
    <div className="w-full">
      {/* 1. SENTNLDRIVE */}
      <section
        id="sentnldrive"
        className="relative isolate scroll-mt-16 snap-start flex min-h-[calc(100dvh-4rem)] w-full flex-col justify-end lg:justify-center px-4 sm:px-6 md:px-12 pt-8 pb-8 lg:py-12 starlink-border-t overflow-hidden"
      >
        <BackgroundSlideshow
          images={SENTINEL_IMAGES}
          direction="left"
          speedSeconds={110}
          overlayClassName="lg:bg-gradient-to-r lg:from-white/95 lg:from-0% lg:via-white/75 lg:via-45% lg:to-white/5 lg:to-100% dark:lg:from-black/90 dark:lg:from-0% dark:lg:via-black/75 dark:lg:via-45% dark:lg:to-black/15 dark:lg:to-100%"
          mobileOverlayClassName="bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.22)_38%,rgba(255,255,255,0.88)_60%,rgba(255,255,255,0.97)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.30)_42%,rgba(0,0,0,0.82)_65%,rgba(0,0,0,0.96)_100%)]"
        />

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center relative z-10">
          <div className="space-y-4 lg:space-y-6 lg:col-span-7">
            {/* Etiqueta de sección visible solo en escritorio */}
            <div className="hidden lg:flex flex-wrap items-center gap-3">
              <span className="text-xs lg:text-[13px] font-semibold tracking-[0.22em] text-neutral-500 dark:text-neutral-400 uppercase">
                01 &middot; Telemetría Vehicular
              </span>
              <span className="border border-neutral-300 dark:border-white/20 bg-neutral-100 dark:bg-white/5 px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold tracking-wider text-neutral-800 dark:text-neutral-100 whitespace-nowrap">
                FASE BETA
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/sentnldrive-logo.webp"
                alt="SENTNLDRIVE"
                className="h-9 w-9 sm:h-11 sm:w-11 object-contain shrink-0"
              />
              <h2 className="text-[2.1rem] leading-[1.06] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-5xl lg:text-[4rem]">
                SENTNLDRIVE
              </h2>
            </div>

            <p className="max-w-xl text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Monitoreo satelital GPS en vivo, alertas de velocidad y detección de eventos de riesgo para el control operativo de flotas comerciales.
            </p>

            {/* Capacidades reales: siempre visibles en PC; en móvil se muestran bajo "MÁS INFO" */}
            <div
              className={`${
                showSentinelInfo ? "grid" : "hidden lg:grid"
              } grid-cols-2 gap-2.5 sm:gap-3 pt-1 max-w-xl`}
            >
              <div className="border border-neutral-200 dark:border-white/10 p-3 sm:p-4 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-900 dark:text-white shrink-0" />
                <span className="text-xs lg:text-[13px] font-semibold text-neutral-900 dark:text-neutral-100 tracking-wide uppercase leading-snug">
                  Monitoreo GPS en tiempo real
                </span>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 p-3 sm:p-4 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5">
                <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-900 dark:text-white shrink-0" />
                <span className="text-xs lg:text-[13px] font-semibold text-neutral-900 dark:text-neutral-100 tracking-wide uppercase leading-snug">
                  Detección de eventos de riesgo
                </span>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 p-3 sm:p-4 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5">
                <Wrench className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-900 dark:text-white shrink-0" />
                <span className="text-xs lg:text-[13px] font-semibold text-neutral-900 dark:text-neutral-100 tracking-wide uppercase leading-snug">
                  Gestión de flotas &amp; mantenimiento
                </span>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 p-3 sm:p-4 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5">
                <Gauge className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-900 dark:text-white shrink-0" />
                <span className="text-xs lg:text-[13px] font-semibold text-neutral-900 dark:text-neutral-100 tracking-wide uppercase leading-snug">
                  Alertas de velocidad en ruta
                </span>
              </div>
            </div>

            {/* Botones: En móvil compactos alineados a la derecha; en PC limpio ingresar */}
            <div className="pt-2 lg:pt-4 flex flex-wrap items-center justify-end lg:justify-start gap-2.5">
              <button
                type="button"
                onClick={() => setShowSentinelLive((v) => !v)}
                className="lg:hidden min-h-[42px] inline-flex items-center gap-1.5 border border-neutral-300 dark:border-white/30 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-neutral-900 dark:text-white uppercase cursor-pointer"
              >
                <span>{showSentinelLive ? "OCULTAR EJEMPLO" : "VER EJEMPLO"}</span>
                {showSentinelLive ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setShowSentinelInfo((v) => !v)}
                className="lg:hidden min-h-[42px] inline-flex items-center gap-1.5 border border-neutral-300 dark:border-white/30 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-neutral-900 dark:text-white uppercase cursor-pointer"
              >
                <span>{showSentinelInfo ? "MENOS INFO" : "MÁS INFO"}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSentinelAppGallery(true)}
                className="min-h-[42px] lg:min-h-[46px] inline-flex items-center gap-1.5 border border-neutral-300 dark:border-white/30 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm hover:border-neutral-900 dark:hover:border-white px-4 lg:px-5 py-2 lg:py-3 text-[11px] lg:text-xs font-semibold tracking-[0.14em] text-neutral-900 dark:text-neutral-100 uppercase transition cursor-pointer"
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>APP MÓVIL</span>
              </button>

              <a
                href={APP_LINKS.sentnldrive}
                className="min-h-[42px] lg:min-h-[46px] inline-flex items-center justify-center border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 lg:px-7 py-2.5 lg:py-3 text-[11px] lg:text-xs font-semibold tracking-[0.16em] transition uppercase"
              >
                INGRESAR A SENTNLDRIVE &rarr;
              </a>
            </div>
          </div>

          {/* Right: Consola interactiva siempre visible en PC; en móvil se abre al pulsar "VER EJEMPLO" */}
          <div className={`${showSentinelLive ? "block" : "hidden lg:block"} lg:col-span-5`}>
            <SentinelConsole />
          </div>
        </div>

        {/* Modal Galería SentnlDrive Móvil */}
        {showSentinelAppGallery &&
          mounted &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Capturas de SENTNLDRIVE Móvil"
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowSentinelAppGallery(false)}
            >
              <div
                className="w-full max-w-xl max-h-[90dvh] overflow-y-auto border border-neutral-200 dark:border-white/20 bg-white dark:bg-neutral-950 p-5 sm:p-7 space-y-4 shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setShowSentinelAppGallery(false)}
                  aria-label="Cerrar galería móvil"
                  className="absolute top-5 right-5 min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="space-y-1 pr-8">
                  <div className="text-xs font-semibold tracking-[0.2em] text-neutral-500 dark:text-neutral-400 uppercase">
                    APLICACIÓN MÓVIL &middot; ANDROID
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                    SENTNLDRIVE MÓVIL
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Monitoreo de conducción personal, mapa GPS en vivo, historial de recorridos y configuración de umbrales de riesgo.
                  </p>
                </div>

                <AppScreenshotGallery
                  title="SENTNLDRIVE Móvil"
                  items={SENTINEL_MOBILE_SCREENSHOTS}
                />
              </div>
            </div>,
            document.body
          )}
      </section>

      {/* 2. DATELAR ACCESS */}
      <section
        id="accesos-qr"
        className="relative isolate scroll-mt-16 snap-start flex min-h-[calc(100dvh-4rem)] w-full flex-col justify-end lg:justify-center px-4 sm:px-6 md:px-12 pt-8 pb-8 lg:py-12 starlink-border-t overflow-hidden"
      >
        <BackgroundSlideshow
          images={ACCESS_IMAGES}
          direction="right"
          speedSeconds={110}
          overlayClassName="lg:bg-gradient-to-r lg:from-white/95 lg:from-0% lg:via-white/75 lg:via-45% lg:to-white/5 lg:to-100% dark:lg:from-black/90 dark:lg:from-0% dark:lg:via-black/75 dark:lg:via-45% dark:lg:to-black/15 dark:lg:to-100%"
          mobileOverlayClassName="bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.22)_38%,rgba(255,255,255,0.88)_60%,rgba(255,255,255,0.97)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.30)_42%,rgba(0,0,0,0.82)_65%,rgba(0,0,0,0.96)_100%)]"
        />

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center relative z-10">
          <div className="space-y-4 lg:space-y-6 lg:col-span-7">
            <div className="hidden lg:flex items-center gap-3">
              <span className="text-xs lg:text-[13px] font-semibold tracking-[0.22em] text-neutral-500 dark:text-neutral-400 uppercase">
                02 &middot; Control de Accesos
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/datelar-access/datelar-access-icon-dark.svg"
                alt="Datelar Access"
                className="h-9 w-9 sm:h-11 sm:w-11 object-contain shrink-0 dark:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/datelar-access/datelar-access-icon-white.svg"
                alt="Datelar Access"
                className="h-9 w-9 sm:h-11 sm:w-11 object-contain shrink-0 hidden dark:block"
              />
              <h2 className="text-[2.1rem] leading-[1.06] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-5xl lg:text-[4rem]">
                DATELAR ACCESS
              </h2>
            </div>

            <p className="max-w-xl text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Boletos digitales con código QR único, control de aforo en tiempo real y validación instantánea en puertas, operativo incluso sin internet.
            </p>

            {/* Beneficios directos: visibles siempre en PC */}
            <div className="hidden lg:grid grid-cols-2 gap-3 pt-2 max-w-xl font-sans">
              <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 shadow-sm">
                <div className="text-neutral-900 dark:text-neutral-100 text-xs lg:text-sm font-semibold tracking-tight mb-0.5 leading-snug">CERO COLAS EN PUERTA</div>
                <div className="text-neutral-600 dark:text-neutral-300 text-xs lg:text-[13px] leading-relaxed">Validación inmediata en menos de 1 segundo.</div>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 shadow-sm">
                <div className="text-neutral-900 dark:text-neutral-100 text-xs lg:text-sm font-semibold tracking-tight mb-0.5 leading-snug">BOLETOS INFALSIFICABLES</div>
                <div className="text-neutral-600 dark:text-neutral-300 text-xs lg:text-[13px] leading-relaxed">Códigos únicos con bloqueo anti-reventa.</div>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 shadow-sm">
                <div className="text-neutral-900 dark:text-neutral-100 text-xs lg:text-sm font-semibold tracking-tight mb-0.5 leading-snug">100% OPERATIVO OFFLINE</div>
                <div className="text-neutral-600 dark:text-neutral-300 text-xs lg:text-[13px] leading-relaxed">Funciona sin señal ni conexión a internet.</div>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 shadow-sm">
                <div className="text-neutral-900 dark:text-neutral-100 text-xs lg:text-sm font-semibold tracking-tight mb-0.5 leading-snug">AFORO EN TIEMPO REAL</div>
                <div className="text-neutral-600 dark:text-neutral-300 text-xs lg:text-[13px] leading-relaxed">Conteo exacto de asistentes al instante.</div>
              </div>
            </div>

            {/* Botones: En móvil alineados a la derecha y compactos */}
            <div className="pt-2 lg:pt-4 flex flex-wrap items-center justify-end lg:justify-start gap-2.5">
              <button
                type="button"
                onClick={() => setShowAccessMethods((v) => !v)}
                className="lg:hidden min-h-[42px] inline-flex items-center gap-2 border border-neutral-300 dark:border-white/30 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-neutral-900 dark:text-white uppercase cursor-pointer"
              >
                <span className="h-2 w-2 rounded-full bg-[#3CC6D9] animate-pulse" />
                <span>{showAccessMethods ? "OCULTAR MÉTODOS" : "MÉTODOS DE INGRESO"}</span>
              </button>

              <a
                href={APP_LINKS.access}
                className="min-h-[42px] lg:min-h-[46px] inline-flex items-center justify-center border-2 border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 lg:px-7 py-2.5 lg:py-3 text-[11px] lg:text-xs font-semibold tracking-[0.16em] transition uppercase"
              >
                INGRESAR A DATELAR ACCESS &rarr;
              </a>

              <a
                href="#contacto"
                className="hidden lg:inline-flex min-h-[46px] items-center justify-center border border-neutral-300 dark:border-white/30 bg-white/95 hover:bg-white dark:bg-neutral-950/90 dark:hover:bg-neutral-900 backdrop-blur-sm px-7 py-3 text-xs font-semibold tracking-[0.18em] text-neutral-900 dark:text-white transition uppercase"
              >
                COTIZAR SERVICIO
              </a>
            </div>
          </div>

          {/* Métodos de ingreso animados: siempre visibles en PC, animados al pulsar en móvil */}
          <div className={`${showAccessMethods ? "block" : "hidden lg:block"} lg:col-span-5`}>
            <div className="border border-neutral-200 dark:border-white/15 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-sm font-sans">
              <div className="flex items-center justify-between text-xs sm:text-[13px] font-semibold tracking-[0.16em] text-neutral-500 dark:text-neutral-400 uppercase border-b border-neutral-200 dark:border-white/10 pb-2.5 sm:pb-3">
                <span>MÉTODOS DE INGRESO SOPORTADOS</span>
                {showAccessMethods && (
                  <span className="lg:hidden text-[#3CC6D9] font-semibold animate-pulse">ACTIVO</span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {ACCESS_METHODS.map((method, idx) => {
                  const Icon = method.icon;
                  const isHighlighted = showAccessMethods && activeAccessStep === idx;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setActiveAccessStep(idx)}
                      className={`border p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-2 transition-all duration-500 cursor-pointer ${
                        isHighlighted
                          ? "border-[#3CC6D9] bg-neutral-100 dark:bg-white/10 scale-[1.03] shadow-sm"
                          : "border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-black/60"
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 sm:h-7 sm:w-7 transition-colors ${
                          isHighlighted ? "text-[#3CC6D9]" : "text-neutral-900 dark:text-white"
                        }`}
                      />
                      <span className="text-xs sm:text-[13px] font-semibold text-neutral-900 dark:text-neutral-100 tracking-wider uppercase">
                        {method.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="text-[11px] sm:text-xs font-medium tracking-wider text-neutral-500 dark:text-neutral-400 text-center pt-1 sm:pt-2">
                FIESTAS &middot; BODAS &middot; GIMNASIOS &middot; TIENDAS &middot; LOCALES
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HARDWARE & IOT */}
      <section
        id="hardware-iot"
        className="relative isolate scroll-mt-16 snap-start flex min-h-[calc(100dvh-4rem)] w-full flex-col justify-end lg:justify-center px-4 sm:px-6 md:px-12 pt-8 pb-8 lg:py-12 starlink-border-t overflow-hidden"
      >
        <BackgroundSlideshow
          images={HARDWARE_IMAGES}
          direction="left"
          speedSeconds={110}
          overlayClassName="lg:bg-gradient-to-r lg:from-white/95 lg:from-0% lg:via-white/75 lg:via-45% lg:to-white/5 lg:to-100% dark:lg:from-black/90 dark:lg:from-0% dark:lg:via-black/75 dark:lg:via-45% dark:lg:to-black/15 dark:lg:to-100%"
          mobileOverlayClassName="bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.22)_38%,rgba(255,255,255,0.88)_60%,rgba(255,255,255,0.97)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.30)_42%,rgba(0,0,0,0.82)_65%,rgba(0,0,0,0.96)_100%)]"
        />

        <div>
        <div className="max-w-3xl space-y-3 sm:space-y-4 relative z-10">
          <span className="hidden lg:inline-block text-xs lg:text-[13px] font-semibold tracking-[0.22em] text-neutral-500 dark:text-neutral-400 uppercase">
            03 &middot; Dispositivos a Medida
          </span>

          <div className="flex items-center gap-3">
            <Cpu className="h-8 w-8 sm:h-10 sm:w-10 text-neutral-900 dark:text-white shrink-0" />
            <h2 className="text-[2.1rem] leading-[1.06] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-5xl lg:text-[4rem]">
              HARDWARE &amp; IOT
            </h2>
          </div>

          <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed max-w-xl">
            Diseño e integración de equipos electrónicos dedicados para la industria.
          </p>
        </div>

        <div
          className={`${
            showHardwareCards ? "grid" : "hidden lg:grid"
          } grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8 relative z-10`}
        >
          <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-5 space-y-1.5 sm:space-y-2 shadow-sm">
            <Cpu className="h-5 w-5 text-neutral-900 dark:text-neutral-100" />
            <h3 className="text-sm sm:text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 uppercase">
              Supervisión Remota
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Lectura y transmisión de sensores en maquinaria e instalaciones de campo.
            </p>
          </div>

          <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-5 space-y-1.5 sm:space-y-2 shadow-sm">
            <Activity className="h-5 w-5 text-neutral-900 dark:text-neutral-100" />
            <h3 className="text-sm sm:text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 uppercase">
              Alertas Tempranas
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Detección anticipada de anomalías operativas para prevenir paradas críticas.
            </p>
          </div>

          <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-5 space-y-1.5 sm:space-y-2 shadow-sm">
            <Layers className="h-5 w-5 text-neutral-900 dark:text-neutral-100" />
            <h3 className="text-sm sm:text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 uppercase">
              Equipos Autónomos
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Dispositivos resistentes a ambientes severos con consumo optimizado.
            </p>
          </div>
        </div>

        <div className="pt-4 lg:pt-8 relative z-10 flex flex-wrap items-center justify-end lg:justify-start gap-2.5">
          <button
            type="button"
            onClick={() => setShowHardwareCards((v) => !v)}
            className="lg:hidden min-h-[42px] inline-flex items-center gap-1.5 border border-neutral-300 dark:border-white/30 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-neutral-900 dark:text-white uppercase cursor-pointer"
          >
            <span>{showHardwareCards ? "OCULTAR DETALLES" : "VER CAPACIDADES"}</span>
          </button>

          <a
            href="#contacto"
            className="min-h-[42px] lg:min-h-[46px] inline-flex items-center justify-center border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 lg:px-7 py-2.5 lg:py-3 text-[11px] lg:text-xs font-semibold tracking-[0.16em] transition uppercase"
          >
            SOLICITAR EQUIPO A MEDIDA
          </a>
        </div>
        </div>
      </section>
    </div>
  );
}
