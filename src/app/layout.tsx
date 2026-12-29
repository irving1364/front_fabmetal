import type { Metadata } from "next"
import { IBM_Plex_Sans, Archivo, IBM_Plex_Mono } from "next/font/google"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import CartDrawer from "@/components/CartDrawer"
import Loader from "@/components/Loader"
import { CartProvider } from "@/context/CartContext"
import { CategoriesProvider } from "@/context/CategoriesContext"
import WhatsAppButton from "@/components/WhatsAppButton"
import { THEME_BOOT_SCRIPT, DEFAULT_THEME } from "@/lib/theme"
import { SITE_URL } from "@/lib/medusa-server"
import { BRAND, instagramUrl } from "@/lib/brand"
import "./globals.css"

// FABMETAL type: IBM Plex Sans (body), Archivo (industrial display headings), IBM Plex Mono (codes, specs)
const sans = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-sans-brand", display: "swap", weight: ["400", "500", "600", "700"] })
const display = Archivo({ subsets: ["latin"], variable: "--font-display-brand", display: "swap", weight: ["600", "700", "800"] })
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono-brand", display: "swap", weight: ["400", "500"] })


export const metadata: Metadata = {
  title: {
    default: "Equipamiento Médico y Fabricación en Acero Inoxidable en Panamá | FABMETAL",
    template: "%s | FABMETAL",
  },
  applicationName: BRAND.name,
  description:
    BRAND.description,
  alternates: { canonical: "./" },
  icons: {
    icon: [
      { url: "/images/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/images/favicon-180.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Equipamiento Médico y Fabricación en Acero Inoxidable en Panamá | FABMETAL",
    description: "Equipamiento médico, de laboratorio y fabricación a medida en acero inoxidable. Soldadura TIG especializada en Panamá.",
    type: "website",
    locale: "es_PA",
    siteName: BRAND.name,
    url: "/",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  metadataBase: new URL(SITE_URL),
}

/** Site-wide structured data: WebSite + Organization + LocalBusiness, linked by @id (see HOME SEO brief). */
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: BRAND.name,
      alternateName: "FabMetal",
      url: `${SITE_URL}/`,
      inLanguage: "es-PA",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND.name,
      legalName: BRAND.legalName,
      url: `${SITE_URL}/`,
      logo: { "@type": "ImageObject", url: `${SITE_URL}${BRAND.logo.color}` },
      sameAs: [instagramUrl],
      image: `${SITE_URL}/images/og-image.png`,
      description: BRAND.description,
      email: BRAND.email,
      telephone: BRAND.phoneE164,
      address: {
        "@type": "PostalAddress",
        streetAddress: BRAND.address.street,
        addressLocality: "Ciudad de Panamá",
        addressCountry: "PA",
      },
      slogan: "Precisión, durabilidad y control en cada proyecto.",
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: BRAND.name,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/contacto`,
      image: `${SITE_URL}/images/og-image.png`,
      telephone: BRAND.phoneE164,
      email: BRAND.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: BRAND.address.street,
        addressLocality: "Ciudad de Panamá",
        addressCountry: "PA",
      },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
      ],
      areaServed: { "@type": "Country", name: "Panamá" },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-PA" data-theme={DEFAULT_THEME} data-scroll-behavior="smooth" suppressHydrationWarning className={`${sans.variable} ${display.variable} ${mono.variable} h-full`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-paper text-text antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
        <CartProvider>
        <CategoriesProvider>
          <Loader />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppButton />
        </CategoriesProvider>
        </CartProvider>
      </body>
    </html>
  )
}
