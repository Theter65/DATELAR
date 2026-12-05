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
  headlineTag: "Tejemos tecnología",
  tagline: "Ingeniería · Electrónica · Software",
  subTagline: "Creadores de SENTNLDRIVE, copiloto vial inteligente",
  location: "Loja, Ecuador",
  email: "datelar.contacto@gmail.com",
  primaryPhoneDisplay: "098 223 4978",
  primaryPhoneInternational: "+593 98 223 4978",
  primaryPhoneE164: "+593982234978",
  whatsappPrimary: "https://wa.me/593982234978",
  nfcUrl: "https://datelar.com/contacto",
};

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/datelarloja/",
  facebook: "https://www.facebook.com/datelarloja",
  tiktok: "https://www.tiktok.com/@datelarloja",
  linkedin: "https://www.linkedin.com/in/datelar-contacto-8291a5454",
  whatsapp: "https://wa.me/593982234978",
  github: "https://github.com/Theter65",
};
