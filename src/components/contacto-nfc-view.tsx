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
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  WhatsappIcon,
} from "./social-icons";

export function ContactoNfcView() {
  const handleDownloadVCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${CONTACT_INFO.company}`,
      `ORG:${CONTACT_INFO.company}`,
      `TITLE:${CONTACT_INFO.tagline}`,
      `TEL;TYPE=WORK,VOICE:${CONTACT_INFO.primaryPhoneE164}`,
      `EMAIL;TYPE=INTERNET:${CONTACT_INFO.email}`,
      `URL:${APP_LINKS.home}/`,
      `URL:${CONTACT_INFO.nfcUrl}`,
      `ADR;TYPE=WORK:;;Loja;;Ecuador`,
      `NOTE:${CONTACT_INFO.headlineTag} | ${CONTACT_INFO.subTagline}`,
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
      name: "Instagram",
      handle: "@datelarloja",
      href: SOCIAL_LINKS.instagram,
      icon: InstagramIcon,
    },
    {
      name: "Facebook",
      handle: "/datelarloja",
      href: SOCIAL_LINKS.facebook,
      icon: FacebookIcon,
    },
    {
      name: "TikTok",
      handle: "@datelarloja",
      href: SOCIAL_LINKS.tiktok,
      icon: TiktokIcon,
    },
    {
      name: "LinkedIn",
      handle: "Datelar",
      href: SOCIAL_LINKS.linkedin,
      icon: LinkedinIcon,
    },
    {
      name: "WhatsApp",
      handle: CONTACT_INFO.primaryPhoneInternational,
      href: SOCIAL_LINKS.whatsapp,
      icon: WhatsappIcon,
    },
    {
      name: "GitHub",
      handle: "Theter65 · Labs",
      href: SOCIAL_LINKS.github,
      icon: GithubIcon,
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
            <span className="border border-neutral-200 dark:border-white/15 bg-white dark:bg-white/5 px-2 py-0.5 text-[10px] font-mono tracking-wider text-neutral-700 dark:text-neutral-300 uppercase">
              LOJA, ECUADOR
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline gap-2">
              <h1 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white">
                {CONTACT_INFO.company}
              </h1>
              <span className="text-xs font-mono tracking-wider text-[#3CC6D9] uppercase">
                &middot; {CONTACT_INFO.headlineTag}
              </span>
            </div>

            <p className="text-xs font-mono tracking-wider text-neutral-700 dark:text-neutral-200 uppercase">
              {CONTACT_INFO.tagline}
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {CONTACT_INFO.subTagline}.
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
            SÍGUENOS EN NUESTRAS REDES
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {socialItems.map((item) => {
              const Icon = item.icon;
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
                    Copiloto vial inteligente y telemetría GPS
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
                    datelar.com &middot; Ingeniería, Electrónica &amp; Software
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-neutral-400 shrink-0" />
            </Link>
          </div>
        </section>

        {/* Información directa */}
        <section className="border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/70 p-4 font-mono text-[11px] text-neutral-600 dark:text-neutral-400 space-y-1.5">
          <div>WEB: https://datelar.com/</div>
          <div>EMAIL: {CONTACT_INFO.email}</div>
          <div>WHATSAPP / TEL: {CONTACT_INFO.primaryPhoneInternational}</div>
          <div>UBICACIÓN: {CONTACT_INFO.location}</div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 dark:border-white/10 py-6 px-4 text-center text-[10px] font-mono text-neutral-500">
        DATELAR &copy; {new Date().getFullYear()} &middot; TEJEMOS TECNOLOGÍA &middot; LOJA, ECUADOR
      </footer>
    </div>
  );
}
