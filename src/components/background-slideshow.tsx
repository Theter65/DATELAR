"use client";

interface BackgroundSlideshowProps {
  images: string[];
  direction?: "left" | "right";
  speedSeconds?: number;
  overlayClassName?: string;
}

export function BackgroundSlideshow({
  images,
  direction = "left",
  speedSeconds = 110,
  overlayClassName = "bg-gradient-to-b from-white/95 via-white/90 to-white/85 lg:bg-gradient-to-r lg:from-white lg:from-0% lg:via-white lg:via-55% lg:to-white/20 lg:to-100% dark:from-black/95 dark:via-black/90 dark:to-black/80 dark:lg:from-black dark:lg:from-0% dark:lg:via-black/95 dark:lg:via-55% dark:lg:to-black/35 dark:lg:to-100%",
}: BackgroundSlideshowProps) {
  if (!images || images.length === 0) return null;

  // Aseguramos que la unidad base tenga al menos 4 imágenes para una cadencia visual fluida
  let baseUnit = images;
  while (baseUnit.length < 4) {
    baseUnit = [...baseUnit, ...images];
  }

  // Duplicamos exactamente 2 veces la unidad base:
  // Al desplazarse con @keyframes de 0% a -50%, la pista se mueve exactamente 1 unidad base y reinicia a 0% sin ningún salto visual.
  const trackImages = [...baseUnit, ...baseUnit];
  const animationClass = direction === "right" ? "animate-slide-track-right" : "animate-slide-track-left";

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Pista continua de imágenes deslizantes de gran formato vertical y panorámicas */}
      <div
        className={`h-full items-center py-2 sm:py-3 flex ${animationClass}`}
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {trackImages.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className="shrink-0 h-[92%] sm:h-[92%] md:h-[95%] w-[100vw] sm:w-[620px] md:w-[860px] lg:w-[1100px] xl:w-[1260px] mx-0 sm:mx-4 overflow-hidden rounded-none sm:rounded-3xl border-0 sm:border sm:border-neutral-300/40 dark:sm:border-white/15 shadow-none sm:shadow-2xl bg-transparent sm:bg-neutral-900/40 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] sm:[mask-image:none]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover opacity-55 sm:opacity-90 dark:opacity-45 dark:sm:opacity-75 contrast-[1.05] brightness-95 dark:brightness-95 transition-opacity"
              loading={index < 4 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* Degradado lateral sutil para bordes limpios */}
      <div className="absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-white dark:from-black to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-white dark:from-black to-transparent pointer-events-none z-10" />

      {/* Degradados verticales superior e inferior para fundirse armónicamente entre secciones */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white dark:from-black to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white dark:from-black to-transparent pointer-events-none z-10" />

      {/* Capa de contraste y gradiente direccional para legibilidad total del texto */}
      <div className={`absolute inset-0 ${overlayClassName} z-10`} />
    </div>
  );
}
