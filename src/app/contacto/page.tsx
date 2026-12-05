import type { Metadata } from "next";
import { ContactoNfcView } from "@/components/contacto-nfc-view";

export const metadata: Metadata = {
  title: "Contacto & Redes | Datelar",
  description:
    "DATELAR · Tejemos tecnología. Ingeniería, Electrónica y Software. Creadores de SENTNLDRIVE, copiloto vial inteligente. Loja, Ecuador.",
  openGraph: {
    title: "DATELAR · Tejemos tecnología",
    description:
      "Ingeniería · Electrónica · Software. Creadores de SENTNLDRIVE, copiloto vial inteligente. Loja, Ecuador.",
    url: "https://datelar.com/contacto",
    siteName: "Datelar",
    type: "website",
  },
};

export default function ContactoPage() {
  return <ContactoNfcView />;
}
