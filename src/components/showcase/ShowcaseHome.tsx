"use client"

import Link from "next/link"
import Image from "next/image"
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi"
import Reveal from "@/components/ui/Reveal"
import InstagramFeed from "@/components/InstagramFeed"
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/instagram-meta"
import type { InstagramPost } from "@/lib/instagram"
import type { ProjectCardData } from "@/components/ProjectCard"
import { useCategories } from "@/context/CategoriesContext"
import type { CategoryNode } from "@/lib/categories"
import type { Product } from "@/types"

interface ShowcaseHomeProps {
  /** Product lines fetched on the server (so the HTML carries real links); falls back to the client context */
  lines?: CategoryNode[]
  /** Featured products ("Destacados" collection) fetched on the server */
  products?: Product[]
  /** Latest Instagram posts fetched on the server (empty -> section hidden) */
  instagram?: InstagramPost[]
  /** Latest published projects from the Medusa admin */
  projects?: ProjectCardData[]
}

/** Facts stated on the current fabmetal.com.pa (about page). Keep claims to what the client publishes. */
const FACTS = [
  { value: "+10", label: "años de experiencia en soldadura especializada" },
  { value: "TIG", label: "soldadura de precisión en acero inoxidable" },
  { value: "1:1", label: "del boceto a la instalación final" },
  { value: "PA", label: "fabricado en Ciudad de Panamá" },
]

const CAPABILITIES = [
  { title: "Soldadura TIG especializada", text: "Uniones limpias y resistentes, el estándar para equipos sanitarios y de laboratorio." },
  { title: "Acero inoxidable y otros metales", text: "Trabajamos todo tipo de acero y metal, con especialidad en acero inoxidable." },
  { title: "Diseño a la medida", text: "Partimos de su boceto, plano o medidas y definimos la solución con usted." },
  { title: "Instalación y servicio", text: "Acompañamos el proyecto hasta la instalación, con atención personalizada y flexible." },
]

const PROCESS = [
  { title: "Boceto", text: "Recibimos su idea, plano o medidas del espacio." },
  { title: "Ingeniería", text: "Definimos materiales, espesores, uniones y acabados." },
  { title: "Fabricación", text: "Corte, conformado y soldadura TIG en nuestro taller." },
  { title: "Control", text: "Verificamos dimensiones, función y terminaciones." },
  { title: "Instalación", text: "Entregamos e instalamos en sitio." },
]

const kicker = "font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-teal"
const arrowLink = "inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:gap-2.5 transition-[gap] duration-300"

/** Section opener, left-aligned with a rule: kicker, title, subtitle and an optional link. */
function SectionHead({ kickerText, title, subtitle, link }: { kickerText: string; title: string; subtitle?: string; link?: { href: string; label: string } }) {
  return (
    <Reveal className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between" stagger={0.1}>
      <div>
        <p className={kicker}>{kickerText}</p>
        <h2 className="display-md mt-3 text-ink text-balance">{title}</h2>
        {subtitle && <p className="mt-3 max-w-2xl text-base sm:text-lg text-text-2">{subtitle}</p>}
      </div>
      {link && <Link href={link.href} className={`${arrowLink} shrink-0`}>{link.label} <FiArrowRight className="w-3.5 h-3.5" /></Link>}
    </Reveal>
  )
}

/** FABMETAL home: full-bleed workshop hero, capabilities, product lines from Medusa, featured models, process, projects and Instagram. */
export default function ShowcaseHome({ lines, products = [], instagram = [], projects = [] }: ShowcaseHomeProps) {
  const ctx = useCategories()
  const parents = lines && lines.length ? lines : ctx.parents

  return (
    <div className="bg-paper text-ink">
      {/* Hero: full-bleed photo under the header */}
      <section className="relative isolate overflow-hidden bg-[#0B1A30] pt-[61px] md:pt-[93px]">
        <Image src="/images/fabmetal/soldadura-tig.webp" alt="Soldador de FABMETAL trabajando acero inoxidable con soldadura TIG" fill priority sizes="100vw" className="-z-10 object-cover object-[70%_center]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,22,42,0.94)_0%,rgba(9,22,42,0.82)_45%,rgba(9,22,42,0.35)_100%)]" />
        <div className="container-custom py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl text-white">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#AFC8F4] animate-rise">FABMETAL · Fabricación en acero inoxidable</p>
            <h1 className="display-lg mt-5 text-white text-balance animate-rise" style={{ animationDelay: "80ms" }}>
              Equipamiento médico y fabricación a medida en acero inoxidable.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 animate-rise" style={{ animationDelay: "160ms" }}>
              Soldadura TIG especializada para clínicas, hospitales, laboratorios y proyectos técnicos. Del boceto a la instalación, hecho en Panamá.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 animate-rise" style={{ animationDelay: "240ms" }}>
              <Link href="/mobiliario" className="btn btn-teal px-7">Ver equipamiento <FiArrowRight className="w-4 h-4" /></Link>
              <Link href="/fabricacion-a-medida" className="btn border border-white/40 px-7 text-white hover:bg-white/10">Fabricación a medida</Link>
            </div>
          </div>
        </div>
        {/* Facts bar */}
        <div className="border-t border-white/10 bg-[#0B1A30]/80 backdrop-blur-sm">
          <ul className="container-custom grid grid-cols-2 lg:grid-cols-4">
            {FACTS.map((f, i) => (
              <li key={f.label} className={`flex items-center gap-4 py-5 ${i % 2 ? "pl-5 border-l border-white/10" : ""} ${i === 2 ? "lg:pl-5 lg:border-l" : ""}`}>
                <span className="font-display text-3xl font-extrabold text-white tnum">{f.value}</span>
                <span className="text-[13px] leading-snug text-white/70">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 01 · Capabilities */}
      <section className="section">
        <div className="container-custom">
          <SectionHead kickerText="Capacidades" title="Taller propio, especialistas en acero inoxidable." subtitle="Fabricamos equipos durables, higiénicos y precisos, con el control de un taller local." />
          <Reveal as="ul" className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {CAPABILITIES.map((c, i) => (
              <li key={c.title} className="bg-paper-2 p-6">
                <span className="font-mono text-[11px] tracking-[0.18em] text-teal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-2">{c.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 02 · Product lines (from Medusa) */}
      <section className="section pt-0">
        <div className="container-custom">
          <SectionHead kickerText="Equipamiento" title="Líneas de equipamiento" subtitle="Equipos en acero inoxidable para entornos clínicos, de laboratorio y técnicos." link={{ href: "/mobiliario", label: "Ver todo el catálogo" }} />
          {parents.length > 0 ? (
            <Reveal as="ul" className="divide-y divide-line border-b border-line" stagger={0.06}>
              {parents.map((p, i) => (
                <li key={p.handle}>
                  <Link href={`/${p.handle}`} className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[4rem_7rem_1fr_auto] sm:gap-6">
                    <span className="font-mono text-sm text-text-3 tnum">{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative hidden h-16 w-28 overflow-hidden rounded-md bg-paper-3 sm:block">
                      <Image src={p.image} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </span>
                    <span>
                      <span className="block font-display text-xl font-bold text-ink transition-colors group-hover:text-teal sm:text-2xl">{p.name}</span>
                      <span className="mt-1 block text-sm text-text-2 line-clamp-1">{p.children.map((c) => c.name).join(" · ") || p.description}</span>
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line-2 text-ink transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                      <FiArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </Reveal>
          ) : (
            <p className="py-10 text-text-2">Estamos preparando el catálogo en línea. Mientras tanto, <Link href="/contacto" className="font-semibold text-teal hover:underline">escríbanos</Link> y le enviamos la información de los equipos.</p>
          )}
        </div>
      </section>

      {/* 03 · Featured models (Destacados) */}
      {products.length > 0 && (
        <section className="section pt-0">
          <div className="container-custom">
            <SectionHead kickerText="Destacados" title="Equipos destacados" link={{ href: "/mobiliario", label: "Ver catálogo" }} />
            <Reveal as="ul" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
              {products.map((p) => (
                <li key={p.id}>
                  <Link href={`/mobiliario/${p.handle}`} className="group block overflow-hidden rounded-lg border border-line bg-paper-2 transition-colors hover:border-teal">
                    <div className="relative aspect-[4/3] bg-white">
                      {p.thumbnail && <Image src={p.thumbnail} alt={p.images[0]?.alt || p.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-5" />}
                    </div>
                    <div className="border-t border-line p-5">
                      <p className={kicker}>{p.categories[0]?.name || p.sku || "Equipo"}</p>
                      <h3 className="mt-2 font-display text-lg font-bold text-ink group-hover:text-teal transition-colors">{p.title}</h3>
                      <span className={`${arrowLink} mt-3`}>Ver ficha técnica <FiArrowRight className="w-3.5 h-3.5" /></span>
                    </div>
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* 04 · Custom fabrication + process on a navy band */}
      <section className="section bg-[#0E2240] text-white">
        <div className="container-custom">
          <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16" stagger={0.12}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src="/images/fabricacion.webp" alt="Taller de FABMETAL fabricando piezas en acero inoxidable" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#AFC8F4]">Fabricación a medida</p>
              <h2 className="display-md mt-3 text-white text-balance">Si no existe en catálogo, lo fabricamos.</h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/75">
                Mesones, lavamanos, carros, estructuras y piezas especiales según sus medidas y su uso. Usted aprueba el diseño; nosotros fabricamos e instalamos.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/fabricacion-a-medida" className="btn bg-white px-7 text-[#0E2240] hover:bg-white/90">Conocer el proceso</Link>
                <Link href="/contacto" className="btn border border-white/30 px-7 text-white hover:bg-white/10">Enviar planos</Link>
              </div>
            </div>
          </Reveal>
          <Reveal as="ol" className="mt-16 grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-5" stagger={0.06}>
            {PROCESS.map((s, i) => (
              <li key={s.title} className="bg-[#0E2240] p-5 sm:p-6">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#AFC8F4]">PASO {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">{s.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 05 · Projects (only what is published from the Medusa admin for FABMETAL) */}
      {projects.length > 0 && (
        <section className="section">
          <div className="container-custom">
            <SectionHead kickerText="Proyectos" title="Proyectos realizados" subtitle="Trabajos fabricados e instalados por nuestro equipo." link={{ href: "/proyectos", label: "Ver proyectos" }} />
            <Reveal as="ul" className="mt-10 grid gap-8 md:grid-cols-2" stagger={0.1}>
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/proyectos/${p.slug}`} className="group block">
                    <div className="plate plate-color aspect-[16/9] rounded-lg bg-paper-3">
                      {p.cover && <Image src={p.cover} alt={p.coverAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-[1.2s] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]" />}
                    </div>
                    <div className="px-1 pt-4">
                      <p className={kicker}>{p.specialty || p.lineLabel}</p>
                      <h3 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-teal transition-colors">{p.title}</h3>
                    </div>
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* 06 · Instagram */}
      <InstagramFeed posts={instagram} handle={INSTAGRAM_HANDLE} url={INSTAGRAM_URL} />
    </div>
  )
}
