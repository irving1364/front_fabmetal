"use client"

import Link from "next/link"
import Image from "next/image"
import { FiArrowUpRight } from "react-icons/fi"
import { useCategories } from "@/context/CategoriesContext"
import { BRAND, instagramUrl, whatsappUrl } from "@/lib/brand"

const heading = "font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/50 mb-4"
const item = "text-sm text-white/80 hover:text-white transition-colors"

/**
 * FABMETAL footer: always deep navy (both themes), with a CTA band on top. KARVEN's footer follows the
 * page theme; this one anchors the brand colour.
 */
export default function Footer() {
  const year = new Date().getFullYear()
  const { parents } = useCategories()

  return (
    <footer className="bg-[#0E2240] text-white">
      <div className="border-b border-white/10">
        <div className="container-custom flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">¿Tiene un proyecto?</p>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">Envíenos sus planos o medidas y le cotizamos.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contacto" className="btn bg-white text-[#0E2240] hover:bg-white/90">Solicitar cotización <FiArrowUpRight className="w-4 h-4" /></Link>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn border border-white/25 text-white hover:bg-white/10">WhatsApp</a>
          </div>
        </div>
      </div>

      <div className="container-custom pt-12 pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${BRAND.name}, inicio`}>
              <span className="relative block w-12 h-12"><Image src={BRAND.logo.white} alt="" fill className="object-contain" sizes="48px" /></span>
              <span className="font-display text-2xl font-extrabold tracking-[0.04em]">FABMETAL</span>
            </Link>
            <p className="mt-5 font-display text-base font-semibold">Precisión, durabilidad y control en cada proyecto.</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">Equipamiento médico, de laboratorio y fabricación a medida en acero inoxidable. Soldadura TIG especializada en Panamá.</p>
          </div>

          <div className="lg:col-span-3">
            <h3 className={heading}><Link href="/mobiliario">Equipamiento</Link></h3>
            <ul className="space-y-2.5">
              {parents.map((p) => <li key={p.handle}><Link href={`/${p.handle}`} className={item}>{p.name}</Link></li>)}
              {parents.length === 0 && <li><Link href="/mobiliario" className={item}>Ver catálogo</Link></li>}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className={heading}>Empresa</h3>
            <ul className="space-y-2.5">
              <li><Link href="/nosotros" className={item}>Nosotros</Link></li>
              <li><Link href="/fabricacion-a-medida" className={item}>Fabricación a medida</Link></li>
              <li><Link href="/proyectos" className={item}>Proyectos</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className={heading}><Link href="/contacto">Contacto</Link></h3>
            <ul className="space-y-2.5">
              <li><a href={`mailto:${BRAND.email}`} className={`${item} break-all`}>{BRAND.email}</a></li>
              <li><a href={whatsappUrl()} target="_blank" rel="noreferrer" className={`${item} tnum`}>{BRAND.phoneDisplay}</a></li>
              <li><a href={instagramUrl} target="_blank" rel="noreferrer" className={item}>@{BRAND.instagram}</a></li>
              <li className="text-sm text-white/60">{BRAND.address.display}</li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">
          © {year} {BRAND.name} · {BRAND.legalName} · Fabricado en Panamá.
        </p>
      </div>
    </footer>
  )
}
