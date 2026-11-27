/**
 * Configuración centralizada de enlaces y subdominios de Datelar.
 * Permite cambiar fácilmente entre URLs de desarrollo, Cloudflare .workers.dev y producción con dominio propio.
 */

export const APP_LINKS = {
  // Dominio raíz principal de la empresa
  home: process.env.NEXT_PUBLIC_HOME_URL || "https://datelar.com",
  
  // Subdominio de Datelar Access (Control de acceso y boletos)
  // Puede sobreescribirse con NEXT_PUBLIC_ACCESS_URL mientras se compra el dominio (ej. https://datelar-access.gera01404.workers.dev o localhost:3001)
  access: process.env.NEXT_PUBLIC_ACCESS_URL || "https://access.datelar.com",
    
  // Subdominio de SENTNLDRIVE (Telemetría y rastreo vehicular)
  // Puede sobreescribirse con NEXT_PUBLIC_SENTINELDRIVE_URL (ej. https://sentineldrive.vercel.app o localhost:3000)
  sentnldrive: process.env.NEXT_PUBLIC_SENTINELDRIVE_URL || "https://sentineldrive.datelar.com",
    
  // Sección interna de Datelar Labs
  labs: "#datelar-labs",
    
  // Sección de contacto
  contact: "#contacto",
};
