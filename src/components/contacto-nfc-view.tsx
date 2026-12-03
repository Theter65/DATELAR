"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Globe,
  Mail,
  MapPin,
  Nfc,
  Phone,
  ShieldCheck,
  Navigation,
} from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { ThemeToggle } from "./theme-toggle";
import { APP_LINKS, CONTACT_INFO, SOCIAL_LINKS } from "@/config/links";
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from "./social-icons";

export function ContactoNfcView() {
  const handleDownloadVCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${CONTACT_INFO.company}`,
      `ORG:${CONTACT_INFO.company};${CONTACT_INFO.tagline}`,
      `TITLE:${CONTACT_INFO.tagline}`,
      `TEL;TYPE=WORK,VOICE:${CONTACT_INFO.primaryPhoneE164}`,
      `TEL;TYPE=CELL:${CONTACT_INFO.secondaryPhoneE164}`,
      `EMAIL;TYPE=INTERNET:${CONTACT_INFO.email}`,
      `URL:${APP_LINKS.home}`,
      `URL:${CONTACT_INFO.nfcUrl}`,
      `ADR;TYPE=WORK:;;Loja;;Ecuador`,
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Datelar-Contacto.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const socialItems = [
    {
      name: "WhatsApp",
      handle: CONTACT_INFO.primaryPhoneDisplay,
      href: SOCIAL_LINKS.whatsapp,
      icon: WhatsappIcon,
    },
    {
      name: "GitHub",
      handle: "Theter65 · Datelar Labs",
      href: SOCIAL_LINKS.github,
      icon: GithubIcon,
    },
    {
      name: "Instagram",
      handle: SOCIAL_LINKS.instagram ? "Seguir perfil" : "Próximamente",
      href: SOCIAL_LINKS.instagram,
      icon: InstagramIcon,
    },
    {
      name: "LinkedIn",
      handle: SOCIAL_LINKS.linkedin ? "Perfil corporativo" : "Próximamente",
      href: SOCIAL_LINKS.linkedin,
      icon: LinkedinIcon,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black text-neutral-900 dark:text-white subtle-grid transition-colors duration-200 flex flex-col">
      {/* Header minimalista compatible con móvil NFC */}
      <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-black/85 backdrop-blur-md border-b border-neutral-200 dark:border-white/10">
        <div className="max-w-lg mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center gap-2 text-xs font-mono tracking-wider text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition uppercase"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>INICIO</span>
          </Link>

          <BrandLogo size={22} />

          <ThemeToggle />
        </div>
      </header>

      {/* Contenedor central NFC mobile-first */}
      <main className="flex-1 w-full max-w-lg mx-auto px-4 py-6 sm:py-10 space-y-6">
        {/* Tarjeta de identidad */}
        <section className="border border-neutral-200 dark:border-white/15 bg-neutral-50/95 dark:bg-neutral-950/95 p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.18em] text-neutral-500 dark:text-neutral-400 uppercase">
              <Nfc className="h-3.5 w-3.5 text-[#3CC6D9]" />
              <span>CONEXIÓN DIRECTA · NFC</span>
            </span>
            <span className="border border-neutral-200 dark:border-white/15 bg-white dark:bg-white/5 px-2 py-0.5 text-[10px] font-mono tracking-wider text-neutral-700 dark:text-neutral-300">
              ECUADOR
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white">
              DATELAR
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {CONTACT_INFO.tagline}. Telemetría vehicular satelital, control de accesos sin colas y hardware a medida.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span>{CONTACT_INFO.location}</span>
          </div>

          {/* Botones de acción principal */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadVCard}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition"
            >
              <Download className="h-4 w-4" />
              <span>GUARDAR CONTACTO (.VCF)</span>
            </button>

            <a
              href={CONTACT_INFO.whatsappPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-neutral-300 dark:border-white/25 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-900 dark:text-white px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition"
            >
              <WhatsappIcon className="h-4 w-4" />
              <span>ESCRIBIR POR WHATSAPP</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${CONTACT_INFO.primaryPhoneE164}`}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-neutral-200 dark:border-white/15 bg-white dark:bg-black hover:border-neutral-400 dark:hover:border-white/30 px-3 py-2.5 text-xs font-mono text-neutral-800 dark:text-neutral-200 transition"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>LLAMAR</span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-neutral-200 dark:border-white/15 bg-white dark:bg-black hover:border-neutral-400 dark:hover:border-white/30 px-3 py-2.5 text-xs font-mono text-neutral-800 dark:text-neutral-200 transition"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>CORREO</span>
              </a>
            </div>
          </div>
        </section>

        {/* Redes Sociales */}
        <section className="space-y-3">
          <div className="text-[10px] font-mono tracking-[0.2em] text-neutral-500 uppercase px-1">
            REDES SOCIALES &amp; CANALES
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {socialItems.map((item) => {
              const Icon = item.icon;
              if (!item.href) {
                return (
                  <div
                    key={item.name}
                    className="border border-neutral-200/70 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950/50 p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-neutral-500">
                      <Icon className="h-4 w-4" />
                      <span className="text-[9px] font-mono uppercase">Pronto</span>
                    </div>
                    <div className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      {item.name}
                    </div>
                    <div className="text-[11px] font-mono text-neutral-500 truncate">
                      {item.handle}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/35 p-3.5 space-y-1.5 transition group"
                >
                  <div className="flex items-center justify-between text-neutral-900 dark:text-white">
                    <Icon className="h-4 w-4" />
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition" />
                  </div>
                  <div className="text-xs font-semibold text-neutral-900 dark:text-white">
                    {item.name}
                  </div>
                  <div className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 truncate">
                    {item.handle}
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Plataformas */}
        <section className="space-y-3">
          <div className="text-[10px] font-mono tracking-[0.2em] text-neutral-500 uppercase px-1">
            PLATAFORMAS DATELAR
          </div>

          <div className="space-y-2.5">
            <a
              href={APP_LINKS.sentnldrive}
              className="min-h-[56px] border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/35 p-4 flex items-center justify-between gap-3 transition"
            >
              <div className="flex items-center gap-3">
                <Navigation className="h-4 w-4 text-neutral-900 dark:text-white shrink-0" />
                <div>
                  <div className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-white uppercase">
                    SENTNLDRIVE
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    Telemetría GPS y gestión de flotas
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-neutral-400 shrink-0" />
            </a>

            <a
              href={APP_LINKS.access}
              className="min-h-[56px] border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/35 p-4 flex items-center justify-between gap-3 transition"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 text-neutral-900 dark:text-white shrink-0" />
                <div>
                  <div className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-white uppercase">
                    DATELAR ACCESS
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    Control de accesos y boletería digital
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-neutral-400 shrink-0" />
            </a>

            <Link
              href="/"
              className="min-h-[56px] border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/35 p-4 flex items-center justify-between gap-3 transition"
            >
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-neutral-900 dark:text-white shrink-0" />
                <div>
                  <div className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-white uppercase">
                    SITIO WEB PRINCIPAL
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    Hardware IoT, Datelar Labs y portafolio
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-neutral-400 shrink-0" />
            </Link>
          </div>
        </section>

        {/* Información directa */}
        <section className="border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/70 p-4 font-mono text-[11px] text-neutral-600 dark:text-neutral-400 space-y-1.5">
          <div>EMAIL: {CONTACT_INFO.email}</div>
          <div>TELÉFONOS: {CONTACT_INFO.primaryPhoneDisplay} / {CONTACT_INFO.secondaryPhoneDisplay}</div>
          <div>PORTAL NFC: datelar.com/contacto</div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 dark:border-white/10 py-6 px-4 text-center text-[10px] font-mono text-neutral-500">
        DATELAR &copy; {new Date().getFullYear()} &middot; HARDWARE IOT, TELEMETRÍA &amp; SOFTWARE
      </footer>
    </div>
  );
}
