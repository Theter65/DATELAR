"use client";

import { useEffect } from "react";
import { APP_LINKS } from "@/config/links";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

export default function AccessRedirectPage() {
  useEffect(() => {
    // Redirigir automáticamente a la aplicación independiente de Datelar Access
    window.location.href = APP_LINKS.access;
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="border border-white/10 bg-neutral-950 p-8 max-w-md w-full space-y-6 shadow-2xl">
        <div className="flex justify-center">
          <div className="h-12 w-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
            REDIRECCIONANDO APLICACIÓN
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-100">DATELAR ACCESS</h1>
          <p className="text-sm text-neutral-300 font-sans leading-relaxed">
            El portal de Datelar Access se encuentra alojado en su propia plataforma independiente.
          </p>
        </div>

        <div className="pt-2">
          <a
            href={APP_LINKS.access}
            className="inline-flex items-center gap-2 border border-white bg-white text-black px-6 py-2.5 text-xs font-semibold tracking-wider uppercase hover:bg-neutral-200 transition"
          >
            <span>INGRESAR AHORA</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="text-[11px] font-mono text-neutral-500 pt-2">
          {APP_LINKS.access}
        </div>
      </div>
    </div>
  );
}
