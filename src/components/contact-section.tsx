"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Nfc } from "lucide-react";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/config/links";
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from "./social-icons";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "SENTNLDRIVE",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="w-full px-4 sm:px-6 md:px-12 py-14 sm:py-24 starlink-border-t">
      <div className="grid gap-8 sm:gap-10 lg:gap-12 lg:grid-cols-12">
        {/* Left Column: Direct Info & Social Channels */}
        <div className="space-y-5 sm:space-y-6 lg:col-span-5">
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.25em] text-neutral-500 uppercase">
            07 &middot; Consulta Directa
          </span>

          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
            CONTACTO &amp; COTIZACIONES
          </h2>

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed max-w-md">
            Consulta sobre <strong>SENTNLDRIVE</strong>, <strong>Datelar Access</strong> o desarrollo de hardware y soluciones a medida.
          </p>

          <div className="pt-4 sm:pt-6 font-mono text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 space-y-2 border-t border-neutral-200 dark:border-white/10">
            <div>&bull; EMAIL: {CONTACT_INFO.email}</div>
            <div>&bull; WHATSAPP / TEL: {CONTACT_INFO.primaryPhoneDisplay} / {CONTACT_INFO.secondaryPhoneDisplay}</div>
            <div>&bull; SEDE: {CONTACT_INFO.location}</div>
            <div>&bull; RESPUESTA ESTIMADA: &lt; 24 HORAS</div>
          </div>

          {/* Redes Sociales & Acceso NFC */}
          <div className="pt-2 space-y-3">
            <div className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
              CANALES DIRECTOS &amp; REDES
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-neutral-900 dark:text-white transition"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsappIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
              </a>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-neutral-900 dark:text-white transition"
              >
                <span className="inline-flex items-center gap-2">
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
              </a>

              {SOCIAL_LINKS.instagram ? (
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-neutral-900 dark:text-white transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <InstagramIcon className="h-4 w-4" />
                    <span>Instagram</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
              ) : (
                <div className="min-h-[44px] border border-neutral-200/70 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950/50 px-3.5 py-2.5 flex items-center justify-between text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-2">
                    <InstagramIcon className="h-4 w-4" />
                    <span>Instagram</span>
                  </span>
                  <span className="text-[9px] font-mono uppercase">Pronto</span>
                </div>
              )}

              {SOCIAL_LINKS.linkedin ? (
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-white/30 px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-neutral-900 dark:text-white transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedinIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
              ) : (
                <div className="min-h-[44px] border border-neutral-200/70 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950/50 px-3.5 py-2.5 flex items-center justify-between text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-2">
                    <LinkedinIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </span>
                  <span className="text-[9px] font-mono uppercase">Pronto</span>
                </div>
              )}
            </div>

            <Link
              href="/contacto"
              className="w-full min-h-[44px] inline-flex items-center justify-between border border-neutral-300 dark:border-white/20 bg-white dark:bg-neutral-950 hover:border-neutral-900 dark:hover:border-white px-4 py-2.5 text-[11px] font-mono tracking-wider text-neutral-900 dark:text-white transition uppercase"
            >
              <span className="inline-flex items-center gap-2">
                <Nfc className="h-4 w-4" />
                <span>TARJETA DIGITAL &amp; PORTAL /CONTACTO</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Column: Clean Industrial Form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="border border-neutral-200 dark:border-white/20 bg-neutral-50 dark:bg-neutral-950 p-12 text-center space-y-4 shadow-sm">
              <div className="text-xs font-mono tracking-widest text-neutral-900 dark:text-white uppercase">
                SOLICITUD REGISTRADA // ESTADO: RECIBIDO
              </div>
              <h3 className="text-2xl font-medium text-neutral-900 dark:text-white">Gracias por comunicarte</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
                Tu mensaje ha sido remitido al equipo de ingeniería de Datelar. Nos pondremos en contacto a la brevedad.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 border border-neutral-300 dark:border-white/30 bg-transparent px-6 py-2.5 text-xs font-medium tracking-[0.15em] text-neutral-900 dark:text-white transition hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black uppercase"
              >
                ENVIAR OTRA CONSULTA
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="border border-neutral-200 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950 p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-sm">
              <div className="grid gap-5 sm:gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-[11px] font-mono tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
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

                <div className="space-y-2">
                  <label className="text-[11px] font-mono tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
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

              <div className="grid gap-5 sm:gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-[11px] font-mono tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
                    TELÉFONO // WHATSAPP
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+593 ..."
                    className="w-full min-h-[44px] border border-neutral-300 dark:border-white/20 bg-white dark:bg-black px-4 py-3 text-base sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:border-black dark:focus:border-white focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-mono tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
                    SERVICIO DE INTERÉS
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full min-h-[44px] border border-neutral-300 dark:border-white/20 bg-white dark:bg-black px-4 py-3 text-base sm:text-sm text-neutral-900 dark:text-white focus:border-black dark:focus:border-white focus:outline-none"
                  >
                    <option value="SENTNLDRIVE" className="bg-white dark:bg-black text-neutral-900 dark:text-white">SENTNLDRIVE (TELEMETRÍA VEHICULAR)</option>
                    <option value="DATELAR ACCESS" className="bg-white dark:bg-black text-neutral-900 dark:text-white">DATELAR ACCESS (CONTROL DE ACCESO)</option>
                    <option value="HARDWARE & IOT" className="bg-white dark:bg-black text-neutral-900 dark:text-white">HARDWARE & IOT A MEDIDA</option>
                    <option value="DATELAR LABS" className="bg-white dark:bg-black text-neutral-900 dark:text-white">DATELAR LABS (INNOVACIÓN & SOFTWARE)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-mono tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
                  DETALLE DE LA CONSULTA *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Especifica número de vehículos, requerimientos de aforo o alcance del hardware..."
                  className="w-full border border-neutral-300 dark:border-white/20 bg-white dark:bg-black px-4 py-3 text-base sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:border-black dark:focus:border-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] border border-neutral-900 bg-neutral-900 dark:border-white dark:bg-white py-3.5 text-xs font-semibold tracking-[0.2em] text-white dark:text-black transition hover:bg-neutral-800 dark:hover:bg-neutral-200 uppercase"
              >
                ENVIAR MENSAJE
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
