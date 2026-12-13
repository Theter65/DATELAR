import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Datelar",
  alternateName: "Datelar Labs",
  url: "https://datelar.com",
  logo: "https://datelar.com/brand/06-Iconos-app-y-redes/foto-perfil-redes-1080px.png",
  slogan: "Tejemos tecnología",
  description:
    "Ingeniería, Electrónica, Hardware IoT, Telemetría Vehicular (SENTNLDRIVE) y Software (Datelar Access) en Loja, Ecuador.",
  email: "datelar.contacto@gmail.com",
  telephone: "+593982234978",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Loja",
    addressCountry: "EC",
  },
  sameAs: [
    "https://www.instagram.com/datelarloja/",
    "https://www.facebook.com/datelarloja",
    "https://www.tiktok.com/@datelarloja",
    "https://www.linkedin.com/in/datelar-contacto-8291a5454",
    "https://github.com/Theter65",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Datelar",
  url: "https://datelar.com",
  inLanguage: "es-EC",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://datelar.com"),
  title: {
    default: "Datelar | Hardware IoT, Telemetría Vehicular & Software",
    template: "%s | Datelar",
  },
  description:
    "DATELAR · Tejemos tecnología. Ingeniería, electrónica, telemetría vehicular GPS (SENTNLDRIVE), control de accesos y boletería digital (Datelar Access) en Loja, Ecuador.",
  keywords: [
    "Datelar",
    "Datelar Loja",
    "Datelar Ecuador",
    "SENTNLDRIVE",
    "Datelar Access",
    "Datelar Labs",
    "telemetría vehicular Ecuador",
    "rastreo GPS Ecuador",
    "control de accesos QR",
    "boletería digital Ecuador",
    "hardware IoT",
    "automatización industrial",
  ],
  authors: [{ name: "Datelar", url: "https://datelar.com" }],
  creator: "Datelar",
  publisher: "Datelar",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "--UIrjofMi17Tje4hAUBv30YVG73m4UFYuEYKJtzMBI",
  },
  icons: {
    icon: [
      { url: "/brand/06-Iconos-app-y-redes/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/06-Iconos-app-y-redes/favicon-32px.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/brand/06-Iconos-app-y-redes/apple-touch-icon.png",
  },
  openGraph: {
    title: "Datelar | Hardware IoT, Telemetría Vehicular & Software",
    description:
      "Tejemos tecnología desde Loja, Ecuador: telemetría vehicular (SENTNLDRIVE), control de accesos (Datelar Access) y hardware a medida.",
    url: "https://datelar.com",
    siteName: "Datelar",
    locale: "es_EC",
    type: "website",
    images: [
      {
        url: "/brand/06-Iconos-app-y-redes/foto-perfil-redes-1080px.png",
        width: 1080,
        height: 1080,
        alt: "Datelar - Ingeniería, Electrónica y Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Datelar | Hardware IoT, Telemetría & Software",
    description:
      "Telemetría vehicular (SENTNLDRIVE), validación de accesos (Datelar Access) y automatización industrial.",
    images: ["/brand/06-Iconos-app-y-redes/foto-perfil-redes-1080px.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`dark ${barlow.variable}`}>
      <head>
        <link rel="icon" href="/brand/06-Iconos-app-y-redes/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={`${barlow.className} font-sans min-h-screen antialiased transition-colors duration-200`}>
        {children}
      </body>
    </html>
  );
}
