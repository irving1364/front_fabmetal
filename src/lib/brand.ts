/**
 * FABMETAL brand identity: one place for the name, contact data and social links used across the site
 * (header, footer, SEO, JSON-LD, emails, WhatsApp). This storefront is a fork of the KARVEN one; keep
 * brand values here instead of hard-coding them in components.
 *
 * Contact data taken from the current fabmetal.com.pa (2026-12-29). Confirm with the client:
 * phone/WhatsApp (the admin's "Empresas" lists 6662-2199 / 6344-8362) and the Instagram handle
 * (the old site links both @fabmetalpa and @fabmetalpanama).
 */
export const BRAND = {
  code: "fabmetal",
  name: "FABMETAL",
  legalName: "MULTISERVICIOS CHIMAR, S.A.",
  short: "FABMETAL",
  tagline: "Fabricación en acero inoxidable",
  description:
    "FABMETAL fabrica equipamiento médico, de laboratorio y soluciones a medida en acero inoxidable en Panamá. Soldadura TIG especializada, del boceto a la instalación.",
  email: "contact@fabmetal.com.pa",
  phoneDisplay: "+507 6726-8167",
  phoneE164: "+50767268167",
  whatsapp: "50767268167",
  whatsappMessage: "Hola, FABMETAL. Quisiera información sobre sus equipos y fabricación.",
  instagram: "fabmetalpa",
  address: {
    street: "Calle Hato Azul, casa N.º 43, La Cabima, Alcalde Díaz",
    city: "Ciudad de Panamá",
    country: "PA",
    display: "La Cabima, Alcalde Díaz, Ciudad de Panamá",
  },
  hours: "Lunes a viernes, 8:00 a. m. – 5:00 p. m.",
  siteUrl: "https://www.fabmetal.com.pa",
  logo: { color: "/images/fabmetal/logo-azul.png", white: "/images/fabmetal/logo-blanco.png" },
} as const

export const whatsappUrl = (text: string = BRAND.whatsappMessage) => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`
export const instagramUrl = `https://www.instagram.com/${BRAND.instagram}/`
