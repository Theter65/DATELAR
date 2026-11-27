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
  speedSeconds = 65,
  overlayClassName = "bg-white/90 dark:bg-black/85 backdrop-blur-[2px]",
}: BackgroundSlideshowProps) {
  if (!images || images.length === 0) return null;

  // Duplicamos el arreglo para asegurar desplazamiento infinito continuo sin saltos
  const repeatedImages = [...images, ...images, ...images];
  const animationClass = direction === "right" ? "animate-slide-track-right" : "animate-slide-track-left";

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
      {/* Pista continua de imágenes deslizantes */}
      <div
        className={`h-full items-center py-6 flex ${animationClass}`}
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {repeatedImages.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className="shrink-0 h-[85%] w-[320px] sm:w-[480px] md:w-[620px] mx-2 sm:mx-3 overflow-hidden rounded-lg border border-neutral-300/30 dark:border-white/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover opacity-35 dark:opacity-25 filter blur-[0.6px] grayscale-[20%]"
              loading={index < 4 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* Degradado lateral sutil para bordes limpios */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white dark:from-black to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white dark:from-black to-transparent pointer-events-none" />

      {/* Capa de contraste y difuminado para legibilidad total del texto */}
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
