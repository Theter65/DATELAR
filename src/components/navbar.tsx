"use client";

import { useState } from "react";
import { BrandLogo } from "./brand-logo";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { APP_LINKS } from "@/config/links";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "SENTNLDRIVE", href: APP_LINKS.sentnldrive },
    { label: "DATELAR ACCESS", href: APP_LINKS.access },
    { label: "HARDWARE & IOT", href: "/#hardware-iot" },
    { label: "DATELAR LABS", href: "/#datelar-labs" },
    { label: "MISIÓN", href: "/#mision" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white/90 dark:bg-black/80 backdrop-blur-md starlink-border-b transition-colors">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 md:px-12">
        <a href="#" className="transition opacity-90 hover:opacity-100">
          <BrandLogo size={24} />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs lg:text-[13px] font-medium tracking-[0.15em] text-neutral-600 dark:text-neutral-400 transition hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons: Theme Toggle & Contact */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="hidden lg:flex items-center">
            <a
              href="#contacto"
              className="rounded-none border border-neutral-300 dark:border-white/30 bg-transparent px-4 py-2 text-xs lg:text-[13px] font-semibold tracking-[0.15em] text-neutral-800 dark:text-neutral-100 transition hover:border-neutral-900 dark:hover:border-neutral-100 hover:bg-neutral-900 dark:hover:bg-neutral-100 hover:text-neutral-50 dark:hover:text-neutral-900 uppercase"
            >
              CONTACTO
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-white lg:hidden transition hover:border-neutral-300 dark:hover:border-neutral-700"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto w-full bg-white dark:bg-black px-6 py-8 lg:hidden transition-colors border-t border-neutral-200 dark:border-white/10">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center text-sm font-medium tracking-[0.2em] text-neutral-800 dark:text-neutral-300 hover:text-black dark:hover:text-white border-b border-neutral-100 dark:border-white/5 pb-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 min-h-[48px] flex items-center justify-center text-center border border-neutral-900 bg-neutral-900 dark:border-white dark:bg-white py-3 text-xs font-semibold tracking-[0.2em] text-white dark:text-black uppercase"
            >
              CONTACTO DIRECTO
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
