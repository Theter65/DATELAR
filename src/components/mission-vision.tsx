export function MissionVision() {
  return (
    <section id="mision" className="w-full px-4 sm:px-6 md:px-12 py-14 sm:py-24 starlink-border-t">
      <div className="space-y-8 sm:space-y-16">
        <div>
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.25em] text-neutral-500 uppercase">
            05 &middot; Dirección Estratégica
          </span>
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl mt-2 sm:mt-3">
            MISIÓN & VISIÓN
          </h2>
        </div>

        <div className="grid gap-4 sm:gap-12 lg:grid-cols-2">
          {/* Misión */}
          <div className="border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 p-5 sm:p-12 space-y-3 sm:space-y-4 shadow-sm">
            <span className="text-[10px] sm:text-xs font-mono tracking-widest text-neutral-500 uppercase">
              PROPÓSITO // MISIÓN
            </span>
            <p className="text-base sm:text-2xl lg:text-3xl font-light text-neutral-900 dark:text-white leading-relaxed sm:leading-snug">
              “Diseñar, integrar y desplegar soluciones de <span className="font-medium text-neutral-900 dark:text-white">hardware IoT y software</span> que transformen datos en decisiones operativas eficientes.”
            </p>
            <div className="pt-2 sm:pt-4 text-[10px] sm:text-xs font-mono text-neutral-600 dark:text-neutral-400">
              SEGURIDAD &bull; CONECTIVIDAD &bull; CONTROL EN TIEMPO REAL
            </div>
          </div>

          {/* Visión */}
          <div className="border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 p-5 sm:p-12 space-y-3 sm:space-y-4 shadow-sm">
            <span className="text-[10px] sm:text-xs font-mono tracking-widest text-neutral-500 uppercase">
              PROYECCIÓN // VISIÓN
            </span>
            <p className="text-base sm:text-2xl lg:text-3xl font-light text-neutral-900 dark:text-white leading-relaxed sm:leading-snug">
              “Consolidarnos como el referente en soluciones de seguridad, rastreo y control de accesos, reconocidos por la confiabilidad de nuestros servicios y la satisfacción de nuestros clientes.”
            </p>
            <div className="pt-2 sm:pt-4 text-[10px] sm:text-xs font-mono text-neutral-600 dark:text-neutral-400">
              CONFIABILIDAD &bull; FACILIDAD DE USO &bull; RESULTADOS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
