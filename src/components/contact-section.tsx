"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Nfc } from "lucide-react";
import { SOCIAL_LINKS } from "@/config/links";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  WhatsappIcon,
} from "./social-icons";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "SENTNLDRIVE",
    message: "",
  });

  const buildWhatsappUrl = () => {
    const text = [
      "Hola Datelar, deseo solicitar una cotización:",
      `• Nombre / Empresa: ${formData.name}`,
      `• Correo: ${formData.email}`,
      `• Teléfono / WhatsApp: ${formData.phone}`,
      `• Servicio: ${formData.service}`,
      `• Consulta: ${formData.message}`,
    ].join("\n");

    return `https://wa.me/593982234978?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsappUrl();
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contacto"
      className="w-full scroll-mt-16 snap-start min-h-[calc(100dvh-4rem)] flex flex-col justify-center px-4 sm:px-6 md:px-12 py-12 sm:py-16 starlink-border-t"
    >
      <div className="grid gap-6 sm:gap-10 lg:gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Título limpio + botones de redes sociales (sin textos ni viñetas extra) */}
        <div className="space-y-5 sm:space-y-6 lg:col-span-5">
          <div className="space-y-3 sm:space-y-4">
            <span className="hidden lg:inline-block text-xs lg:text-[13px] font-semibold tracking-[0.22em] text-neutral-500 dark:text-neutral-400 uppercase">
              06 &middot; Consulta Directa
            </span>

            <h2 className="text-[2.1rem] leading-[1.06] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-5xl">
              CONTACTO &amp; COTIZACIONES
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 transition"
            >
              <span className="inline-flex items-center gap-2">
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
            </a>

            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 transition"
            >
              <span className="inline-flex items-center gap-2">
                <FacebookIcon className="h-4 w-4" />
                <span>Facebook</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
            </a>

            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 transition"
            >
              <span className="inline-flex items-center gap-2">
                <TiktokIcon className="h-4 w-4" />
                <span>TikTok</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 transition"
            >
              <span className="inline-flex items-center gap-2">
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
            </a>

            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 transition"
            >
              <span className="inline-flex items-center gap-2">
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
            </a>

            <Link
              href="/contacto"
              className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 transition"
            >
              <span className="inline-flex items-center gap-2">
                <Nfc className="h-4 w-4" />
                <span>Tarjeta NFC</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
            </Link>
          </div>
        </div>

        {/* Right Column: Formulario con envío directo a WhatsApp */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="border border-neutral-200 dark:border-white/20 bg-neutral-50 dark:bg-neutral-950 p-6 sm:p-12 text-center space-y-4 shadow-sm">
              <div className="text-xs font-mono tracking-widest text-neutral-900 dark:text-white uppercase">
                COTIZACIÓN LISTA PARA ENVIAR
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                Redirigiendo a WhatsApp
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-md mx-auto">
                Tu consulta ya está armada con todos tus datos. Si no se abrió WhatsApp automáticamente, pulsa el botón de abajo.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-6 py-2.5 text-xs font-semibold tracking-[0.15em] transition uppercase"
                >
                  <WhatsappIcon className="h-4 w-4" />
                  <span>ABRIR WHATSAPP</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="w-full sm:w-auto min-h-[44px] border border-neutral-300 dark:border-white/30 bg-transparent px-6 py-2.5 text-xs font-medium tracking-[0.15em] text-neutral-900 dark:text-white transition hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black uppercase cursor-pointer"
                >
                  EDITAR CONSULTA
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950 p-5 sm:p-8 space-y-4 sm:space-y-6 shadow-sm"
            >
              <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-xs sm:text-[13px] font-semibold tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
                    NOMBRE O EMPRESA *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Identificación"
                    className="w-full min-h-[44px] border border-neutral-300 dark:border-white/20 bg-white dark:bg-black px-4 py-3 text-base sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:border-black dark:focus:border-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-xs sm:text-[13px] font-semibold tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
                    CORREO ELECTRÓNICO *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nombre@empresa.com"
                    className="w-full min-h-[44px] border border-neutral-300 dark:border-white/20 bg-white dark:bg-black px-4 py-3 text-base sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:border-black dark:focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-xs sm:text-[13px] font-semibold tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
                    TELÉFONO // WHATSAPP *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+593 ..."
                    className="w-full min-h-[44px] border border-neutral-300 dark:border-white/20 bg-white dark:bg-black px-4 py-3 text-base sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:border-black dark:focus:border-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-xs sm:text-[13px] font-semibold tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
                    SERVICIO DE INTERÉS
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full min-h-[44px] border border-neutral-300 dark:border-white/20 bg-white dark:bg-black px-4 py-3 text-base sm:text-sm text-neutral-900 dark:text-white focus:border-black dark:focus:border-white focus:outline-none"
                  >
                    <option value="SENTNLDRIVE" className="bg-white dark:bg-black text-neutral-900 dark:text-white">
                      SENTNLDRIVE (TELEMETRÍA VEHICULAR)
                    </option>
                    <option value="DATELAR ACCESS" className="bg-white dark:bg-black text-neutral-900 dark:text-white">
                      DATELAR ACCESS (CONTROL DE ACCESO)
                    </option>
                    <option value="HARDWARE & IOT" className="bg-white dark:bg-black text-neutral-900 dark:text-white">
                      HARDWARE &amp; IOT A MEDIDA
                    </option>
                    <option value="DATELAR LABS" className="bg-white dark:bg-black text-neutral-900 dark:text-white">
                      DATELAR LABS (INNOVACIÓN &amp; SOFTWARE)
                    </option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-xs sm:text-[13px] font-semibold tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
                  DETALLE DE LA CONSULTA *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Especifica número de vehículos, requerimientos de aforo o alcance del hardware..."
                  className="w-full border border-neutral-300 dark:border-white/20 bg-white dark:bg-black px-4 py-3 text-base sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:border-black dark:focus:border-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 border border-neutral-900 bg-neutral-900 dark:border-white dark:bg-white px-7 py-3 text-xs font-semibold tracking-[0.18em] text-white dark:text-black transition hover:bg-neutral-800 dark:hover:bg-neutral-200 uppercase cursor-pointer"
                >
                  <WhatsappIcon className="h-4 w-4" />
                  <span>ENVIAR A WHATSAPP</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
