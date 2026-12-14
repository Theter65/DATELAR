"use client";

import { useEffect, useRef, useState } from "react";

interface BackgroundSlideshowProps {
  images: string[];
  direction?: "left" | "right";
  speedSeconds?: number;
  overlayClassName?: string;
  mobileOverlayClassName?: string;
}

export function BackgroundSlideshow({
  images,
  direction = "left",
  speedSeconds = 110,
  overlayClassName = "bg-gradient-to-r from-white/95 from-0% via-white/75 via-45% to-white/5 to-100% dark:from-black/90 dark:from-0% dark:via-black/75 dark:via-45% dark:to-black/15 dark:to-100%",
  mobileOverlayClassName = "bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.22)_38%,rgba(255,255,255,0.88)_60%,rgba(255,255,255,0.97)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.30)_42%,rgba(0,0,0,0.82)_65%,rgba(0,0,0,0.96)_100%)]",
}: BackgroundSlideshowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Solo animamos la transición de fotos en móvil cuando la sección está visible en pantalla
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !images || images.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isVisible, images]);

  if (!images || images.length === 0) return null;

  let baseUnit = images;
  while (baseUnit.length < 4) {
    baseUnit = [...baseUnit, ...images];
  }

  const trackImages = [...baseUnit, ...baseUnit];
  const animationClass = direction === "right" ? "animate-slide-track-right" : "animate-slide-track-left";

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Vista Móvil (< lg): Transición suave por opacidad entre imágenes verticales (bajo consumo de CPU) */}
      <div className="lg:hidden absolute inset-0">
        {images.map((src, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={`${src}-${idx}`}
              src={src}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
                isCurrent ? "opacity-100 z-[1]" : "opacity-0 z-0"
              }`}
              loading={idx <= 1 ? "eager" : "lazy"}
            />
          );
        })}
        <div className={`absolute inset-0 ${mobileOverlayClassName} z-10`} />
      </div>

      {/* Vista Escritorio (lg+): Pista continua de imágenes deslizantes */}
      <div className="hidden lg:block absolute inset-0">
        <div
          className={`h-full items-center py-3 flex ${animationClass}`}
          style={{ animationDuration: `${speedSeconds}s` }}
        >
          {trackImages.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="shrink-0 h-[95%] w-[1100px] xl:w-[1260px] mx-4 overflow-hidden rounded-3xl border border-neutral-300/40 dark:border-white/15 shadow-2xl bg-neutral-900/40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover opacity-95 dark:opacity-90 contrast-[1.05] brightness-95 transition-opacity"
                loading={index < 4 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-white dark:from-black to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-white dark:from-black to-transparent pointer-events-none z-10" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white dark:from-black to-transparent pointer-events-none z-10" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white dark:from-black to-transparent pointer-events-none z-10" />

        <div className={`absolute inset-0 ${overlayClassName} z-10`} />
      </div>
    </div>
  );
}
