"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export interface AppScreenshotItem {
  src: string;
  label: string;
}

interface AppScreenshotGalleryProps {
  title: string;
  items: AppScreenshotItem[];
}

export function AppScreenshotGallery({ title, items }: AppScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!items || items.length === 0) return null;

  const safeIndex = activeIndex % items.length;
  const current = items[safeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % items.length);

  return (
    <div className="space-y-3">
      {/* Main phone frame preview */}
      <div className="relative border border-neutral-200 dark:border-white/15 bg-neutral-100 dark:bg-black/80 p-3 flex flex-col items-center">
        <div className="w-full flex items-center justify-between text-[11px] font-medium tracking-wider text-neutral-600 dark:text-neutral-400 uppercase pb-2">
          <span className="truncate">
            {safeIndex + 1}/{items.length} &middot; {current.label}
          </span>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="inline-flex items-center gap-1 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition cursor-pointer"
            aria-label={`Ampliar captura de ${title}`}
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Ampliar</span>
          </button>
        </div>

        <div className="relative w-full flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Captura anterior"
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center border border-neutral-300 dark:border-white/20 bg-white/90 dark:bg-neutral-900/90 text-neutral-800 dark:text-neutral-100 hover:border-neutral-900 dark:hover:border-white transition cursor-pointer shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="relative overflow-hidden rounded-xl border border-neutral-300 dark:border-white/20 bg-neutral-950 shadow-md cursor-zoom-in group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={`${title} - ${current.label}`}
              className="h-[270px] sm:h-[320px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.01]"
            />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Siguiente captura"
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center border border-neutral-300 dark:border-white/20 bg-white/90 dark:bg-neutral-900/90 text-neutral-800 dark:text-neutral-100 hover:border-neutral-900 dark:hover:border-white transition cursor-pointer shrink-0"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Thumbnails selector */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 w-full">
          {items.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-2.5 py-1 text-[11px] font-semibold tracking-wide border transition cursor-pointer ${
                idx === safeIndex
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-neutral-300 dark:border-white/15 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-neutral-500 dark:hover:border-white/40"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Zoom */}
      {zoomOpen &&
        mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada de ${title}`}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setZoomOpen(false)}
          >
            <div
              className="relative flex flex-col items-center gap-3 max-w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between w-full gap-4 text-white text-xs sm:text-sm font-semibold">
                <span>
                  {title} &middot; {current.label}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Cerrar vista ampliada"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center border border-white/25 bg-black/60 text-white hover:bg-white hover:text-black transition cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center gap-2 sm:gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Captura anterior"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center border border-white/25 bg-black/60 text-white hover:bg-white hover:text-black transition cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.src}
                  alt={`${title} - ${current.label}`}
                  className="max-h-[78dvh] w-auto rounded-2xl border border-white/20 shadow-2xl object-contain"
                />

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Siguiente captura"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center border border-white/25 bg-black/60 text-white hover:bg-white hover:text-black transition cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
