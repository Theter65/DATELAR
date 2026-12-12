"use client";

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
  overlayClassName = "bg-gradient-to-r from-white from-0% via-white via-55% to-white/20 to-100% dark:from-black dark:from-0% dark:via-black/95 dark:via-55% dark:to-black/35 dark:to-100%",
  mobileOverlayClassName = "bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.22)_38%,rgba(255,255,255,0.88)_60%,rgba(255,255,255,0.97)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.30)_42%,rgba(0,0,0,0.82)_65%,rgba(0,0,0,0.96)_100%)]",
}: BackgroundSlideshowProps) {
  if (!images || images.length === 0) return null;

  // En escritorio mantenemos el carrusel continuo; en móvil usamos una imagen vertical liviana de alto rendimiento.
  let baseUnit = images;
  while (baseUnit.length < 4) {
    baseUnit = [...baseUnit, ...images];
  }

  const trackImages = [...baseUnit, ...baseUnit];
  const animationClass = direction === "right" ? "animate-slide-track-right" : "animate-slide-track-left";

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Vista Móvil (< lg): Imagen vertical nítida y liviana estilo Starlink sin sobrecargar el procesador */}
      <div className="lg:hidden absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[0]}
          alt=""
          className="w-full h-full object-cover object-center opacity-100"
          loading="eager"
        />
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
                className="w-full h-full object-cover opacity-90 dark:opacity-75 contrast-[1.05] brightness-95 transition-opacity"
                loading={index < 4 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        {/* Degradado lateral sutil para bordes limpios */}
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-white dark:from-black to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-white dark:from-black to-transparent pointer-events-none z-10" />

        {/* Degradados verticales superior e inferior */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white dark:from-black to-transparent pointer-events-none z-10" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white dark:from-black to-transparent pointer-events-none z-10" />

        {/* Capa de contraste y gradiente direccional para escritorio */}
        <div className={`absolute inset-0 ${overlayClassName} z-10`} />
      </div>
    </div>
  );
}
