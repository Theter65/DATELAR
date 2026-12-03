/**
 * Configuración centralizada de enlaces y subdominios de Datelar.
 * Permite cambiar fácilmente entre URLs de desarrollo, Cloudflare .workers.dev y producción con dominio propio.
 */

export const APP_LINKS = {
  // Dominio raíz principal de la empresa
  home: process.env.NEXT_PUBLIC_HOME_URL || "https://datelar.com",

  // Subdominio de Datelar Access (Control de acceso y boletos)
  access: process.env.NEXT_PUBLIC_ACCESS_URL || "https://access.datelar.com",

  // Subdominio de SENTNLDRIVE (Telemetría y rastreo vehicular)
  sentnldrive: process.env.NEXT_PUBLIC_SENTINELDRIVE_URL || "https://sentineldrive.datelar.com",

  // Sección interna de Datelar Labs
  labs: "#datelar-labs",

  // Sección de contacto en página principal y tarjeta NFC directa
  contact: "#contacto",
  contactPage: "/contacto",
};

export const CONTACT_INFO = {
  company: "DATELAR",
  tagline: "Hardware IoT, Telemetría & Software",
  location: "Loja, Ecuador · Operación Nacional",
  email: "contacto@datelar.com",
  primaryPhoneDisplay: "098 404 7116",
  primaryPhoneE164: "+593984047116",
  secondaryPhoneDisplay: "098 711 0030",
  secondaryPhoneE164: "+593987110030",
  whatsappPrimary:
    "https://wa.me/593984047116?text=Hola%20Datelar,%20deseo%20informaci%C3%B3n%20sobre%20sus%20soluciones",
  whatsappSecondary:
    "https://wa.me/593987110030?text=Hola%20Datelar,%20deseo%20informaci%C3%B3n%20sobre%20sus%20soluciones",
  nfcUrl: "https://datelar.com/contacto",
};

export const SOCIAL_LINKS = {
  whatsapp: CONTACT_INFO.whatsappPrimary,
  github: "https://github.com/Theter65",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
};
