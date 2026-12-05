import type { Metadata } from "next";
import { ContactoNfcView } from "@/components/contacto-nfc-view";

export const metadata: Metadata = {
  title: "Contacto & Redes | Datelar",
  description:
    "DATELAR · Tejemos tecnología. Ingeniería, Electrónica y Software. Loja, Ecuador.",
  openGraph: {
    title: "DATELAR · Tejemos tecnología",
    description:
      "Ingeniería · Electrónica · Software. Loja, Ecuador.",
    url: "https://datelar.com/contacto",
    siteName: "Datelar",
    type: "website",
  },
};

export default function ContactoPage() {
  return <ContactoNfcView />;
}
