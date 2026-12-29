import type { Metadata } from "next"
import Link from "next/link"
import ContactForm from "@/components/ContactForm"
import Reveal from "@/components/ui/Reveal"
import { BRAND, whatsappUrl } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Contacto",
  description: "Solicite una cotización de equipamiento en acero inoxidable o fabricación a medida con FABMETAL en Ciudad de Panamá.",
}

const INFO: [string, string, string?][] = [
  ["Correo", BRAND.email, `mailto:${BRAND.email}`],
  ["WhatsApp", BRAND.phoneDisplay, whatsappUrl()],
  ["Taller", `${BRAND.address.street}, ${BRAND.address.city}, Panamá.`],
  ["Horario de atención", BRAND.hours],
]

export default function ContactPage() {
  return (
    <div className="bg-paper pt-28 lg:pt-36 pb-20">
      <div className="container-custom">
        <div className="rule-strong pt-5 grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-teal">Contacto</p>
            <h1 className="display-lg mt-4 text-ink text-balance">Cuéntenos qué necesita fabricar.</h1>
          </div>
          <div className="lg:col-span-4 text-base leading-relaxed text-text-2 space-y-3">
            <p>Desde un equipo de catálogo hasta una pieza a medida en acero inoxidable, compártanos su requerimiento.</p>
            <p>Puede incluir cantidades, dimensiones, planos o fotografías. Revisaremos la información para definir los requisitos y preparar una propuesta.</p>
          </div>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <dl className="border-t border-line-2">
                {INFO.map(([k, v, href]) => (
                  <div key={k} className="grid gap-1 py-3.5 border-b border-line text-sm">
                    <dt className="text-text-3">{k}</dt>
                    <dd className="text-ink tnum">{href ? <a href={href} className="hover:text-teal">{v}</a> : v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8">
                <h2 className="font-display text-xl text-ink">¿Ya seleccionó productos del catálogo?</h2>
                <p className="mt-2 text-sm text-text-2 leading-relaxed">
                  Envíenos su lista de cotización con los modelos y cantidades. Revisaremos su solicitud para preparar una propuesta.
                </p>
                <Link href="/checkout" className="link-arrow !text-sm mt-3">Enviar lista de cotización</Link>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <div className="card p-6 sm:p-10">
                <h2 className="font-display text-3xl text-ink">Envíenos su solicitud</h2>
                <div className="mt-8"><ContactForm /></div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  )
}
