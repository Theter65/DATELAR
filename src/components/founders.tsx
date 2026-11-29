export function Founders() {
  const founders = [
    {
      name: "ELIO ROMERO",
      role: "COFUNDADOR // DISPOSITIVOS & HARDWARE IOT",
      bio: "Especialista en el desarrollo de dispositivos electrónicos, automatización y soluciones de sensores para operaciones en campo.",
      discipline: "INGENIERO EN TELECOMUNICACIONES (UNL)",
    },
    {
      name: "GERARDO GONZA",
      role: "COFUNDADOR // ARQUITECTURA DE SOFTWARE",
      bio: "Diseño la arquitectura de plataformas digitales y sistemas de software orientados a la seguridad, control y experiencia de usuario.",
      discipline: "INGENIERO EN TELECOMUNICACIONES (UNL)",
    },
  ];

  return (
    <section id="equipo" className="w-full px-4 sm:px-6 md:px-12 py-16 sm:py-24 starlink-border-t">
      <div className="space-y-10 sm:space-y-16">
        <div>
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.25em] text-neutral-500 uppercase">
            06 &middot; Liderazgo Técnico
          </span>
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl mt-3">
            EQUIPO FUNDADOR
          </h2>
          <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 font-mono">
            Ingenieros en Telecomunicaciones graduados en la Universidad Nacional de Loja (UNL).
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {founders.map((f) => (
            <div
              key={f.name}
              className="border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 p-6 sm:p-10 space-y-5 sm:space-y-6 shadow-sm"
            >
              <div>
                <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                  {f.role}
                </span>
                <h3 className="text-2xl font-medium text-neutral-900 dark:text-white tracking-wide mt-1">
                  {f.name}
                </h3>
              </div>

              <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                {f.bio}
              </p>

              <div className="pt-4 border-t border-neutral-200 dark:border-white/5 font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
                ESPECIALIDAD: {f.discipline}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
