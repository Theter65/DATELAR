import type { Metadata } from "next";
import { ContactoNfcView } from "@/components/contacto-nfc-view";

export const metadata: Metadata = {
  title: "Contacto & Redes | Datelar",
  description:
    "Contacto directo, tarjeta digital NFC, WhatsApp, redes sociales y plataformas digitales de Datelar.",
  openGraph: {
    title: "Contacto & Redes | Datelar",
    description:
      "Conecta directamente con Datelar: WhatsApp, correo corporativo, redes sociales y acceso a SENTNLDRIVE y Datelar Access.",
    url: "https://datelar.com/contacto",
    siteName: "Datelar",
    type: "website",
  },
};

export default function ContactoPage() {
  return <ContactoNfcView />;
}
