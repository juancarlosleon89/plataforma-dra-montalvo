import type { Metadata, Viewport } from "next";
import "./globals.css";
import { env } from "@/lib/env";
import { EnlaceAuth } from "@/components/EnlaceAuth";

export const metadata: Metadata = {
  metadataBase: new URL(env.sitioUrl),
  title: {
    default: "Dra. Monserrath Montalvo · Prótesis y Rehabilitación Oral en Ambato",
    template: "%s · Dra. Monserrath Montalvo",
  },
  description:
    "Consultorio de la Dra. Monserrath Montalvo, especialista en rehabilitación oral en Ambato: prótesis dentales, diseño de sonrisa y estética dental. Agende su cita en línea.",
  // Imagen para compartir en WhatsApp, Facebook, etc.: 1200×630 (el tamaño que esas apps esperan).
  openGraph: {
    type: "website", locale: "es_EC", siteName: "Dra. Monserrath Montalvo",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "Dra. Monserrath Montalvo · Prótesis y Rehabilitación Oral en Ambato" }],
  },
  twitter: { card: "summary_large_image", images: ["/img/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#efeee9", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-EC">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300;1,6..72,400&family=Zalando+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <EnlaceAuth />
        {children}
      </body>
    </html>
  );
}
