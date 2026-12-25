import type { Metadata } from "next";
import { Poppins, Montserrat, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";
import LandingChrome from "@/components/LandingChrome";
import BeamsBackground from "@/components/ui/beams-background";
import { Analytics } from "@vercel/analytics/react";
import {
  GoogleTagManager,
  GoogleTagManagerNoScript,
} from "@/components/GoogleTagManager";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

// Etiquetas y datos, en todo el sitio.
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const BASE_URL = "https://www.resueltoagency.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: `${SITE.brandName} | Agencia de marketing y publicidad con IA`,
  description:
    "Spots con IA sin set ni rodaje, páginas web, tiendas virtuales, Google Ads, SEO y eventos. Mira lo que hicimos para WIN, Livoltek y Wellmax.",
  keywords: [
    "creación de contenido con IA",
    "videos con IA para empresas",
    "producción de video con IA",
    "agencia contenido IA Perú",
    "video IA publicitario",
    "contenido B2B con IA",
    "automatización con IA",
    "videos cinematográficos IA",
    "marketing B2B Perú",
    "agencia IA Lima",
  ],
  authors: [{ name: SITE.visibleName }],
  creator: SITE.brandName,
  openGraph: {
    title: `${SITE.brandName} | Agencia de marketing y publicidad con IA`,
    description: "Spots con IA sin set ni rodaje, páginas web, tiendas virtuales, Google Ads, SEO y eventos. Mira lo que hicimos para WIN, Livoltek y Wellmax.",
    url: BASE_URL,
    siteName: SITE.brandName,
    type: "website",
    locale: "es_PE",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE.brandName} | Agencia de marketing y publicidad con IA`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brandName} | Agencia de marketing y publicidad con IA`,
    description: "Spots con IA sin set ni rodaje, páginas web, tiendas virtuales, Google Ads, SEO y eventos. Mira lo que hicimos para WIN, Livoltek y Wellmax.",
    images: ["/opengraph-image"],
  },
  verification: {
    // Dos propiedades de Search Console verificadas contra el mismo sitio.
    // La primera ya estaba activa: quitarla desverificaría esa propiedad.
    google: [
      "EOLyAFsuuXHf1BIxB1N6Z2mJpf0Py09NkeO6-QYRqGw",
      "qTqu-d6Nrf6pTcf4riM7137dqlupMmxtwRpk80QUyBc",
    ],
  },
  icons: {
    icon: "/images/logo-mark.png",
    shortcut: "/images/logo-mark.png",
    apple: "/images/logo-mark.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.resueltoagency.com/#organization",
  "name": "Resuelto",
  "alternateName": "Resuelto Agency",
  "legalName": "RESUELTO SMART SOLUTIONS S.A.C.",
  "url": "https://www.resueltoagency.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.resueltoagency.com/images/logo-mark.png",
    "width": 512,
    "height": 512,
  },
  "description": "Agencia de marketing y publicidad con IA en Lima, Perú: spots y contenido de marca, eventos y ferias, páginas web, tiendas virtuales, Google Ads, SEO, videojuegos a medida y capacitación en IA.",
  "foundingDate": "2023",
  "email": "roberth@resueltoagency.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Lima",
    "addressCountry": "PE",
  },
  "areaServed": ["PE", "CL", "AR", "MX", "CO"],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "availableLanguage": "Spanish",
    "url": "https://wa.me/51936529753",
  },
  "sameAs": [
    "https://www.instagram.com/resueltoagency",
    "https://www.linkedin.com/company/resuelto-agency",
    "https://www.facebook.com/resueltoagency",
    "https://www.youtube.com/@ResueltoAgency",
  ],
  "founder": [
    {
      "@type": "Person",
      "@id": "https://www.resueltoagency.com/#founder",
      "name": "Manuel Severo",
      "jobTitle": "Socio fundador, dirección creativa",
      "url": "https://www.resueltoagency.com/sobre-mi",
      "sameAs": [
        "https://www.linkedin.com/in/manuel-severo",
        "https://www.instagram.com/bubu_thecreator",
      ],
    },
    {
      "@type": "Person",
      "name": "Julio Peña",
      "jobTitle": "Socio fundador, dirección de arte IA",
      "url": "https://www.resueltoagency.com/sobre-mi",
    },
    {
      "@type": "Person",
      "name": "Roberth Reyes",
      "jobTitle": "Socio fundador, marketing y estrategia digital",
      "url": "https://www.resueltoagency.com/sobre-mi",
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.resueltoagency.com/#website",
  "url": "https://www.resueltoagency.com",
  "name": "RESUELTO",
  "inLanguage": "es-PE",
  "publisher": {
    "@id": "https://www.resueltoagency.com/#organization",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <head>
        <meta name="theme-color" content="#060608" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <GoogleTagManager />
        <GoogleAnalytics />
      </head>
      <body
        className={`${poppins.variable} ${montserrat.variable} ${inter.variable} ${mono.variable} bg-bg text-cream antialiased`}
      >
        <GoogleTagManagerNoScript />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-neon-green focus:text-bg focus:rounded focus:font-semibold focus:text-sm"
        >
          Saltar al contenido
        </a>
        <BeamsBackground intensity="medium" />
        <LandingChrome />
        {children}
        <Analytics />
        {/* Honeypot: invisible to humans, bots follow it and get logged */}
        <a href="/trap-bot" style={{ display: 'none' }} aria-hidden="true" tabIndex={-1}>.</a>
      </body>
    </html>
  );
}
