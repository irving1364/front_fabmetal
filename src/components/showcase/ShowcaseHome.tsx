"use client"

import Link from "next/link"
import Image from "next/image"
import { FiArrowRight, FiArrowUpRight, FiZap, FiLayers, FiPenTool, FiTruck } from "react-icons/fi"
import Reveal from "@/components/ui/Reveal"
import InstagramFeed from "@/components/InstagramFeed"
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/instagram-meta"
import type { InstagramPost } from "@/lib/instagram"
import type { ProjectCardData } from "@/components/ProjectCard"
import { useCategories } from "@/context/CategoriesContext"
import { DEFAULT_LINE_IMAGE, type CategoryNode } from "@/lib/categories"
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

/** What FABMETAL does, from the current fabmetal.com.pa. Keep claims to what the client publishes. */
const CAPABILITIES = [
  { icon: FiZap, title: "Soldadura TIG", text: "Uniones limpias y resistentes, el estándar para equipos sanitarios y de laboratorio." },
  { icon: FiLayers, title: "Acero inoxidable y otros metales", text: "Trabajamos todo tipo de acero y metal, con especialidad en acero inoxidable." },
  { icon: FiPenTool, title: "Diseño a la medida", text: "Partimos de su boceto, plano o medidas y definimos la solución con usted." },
  { icon: FiTruck, title: "Instalación", text: "Acompañamos el proyecto hasta dejarlo instalado y funcionando." },
]

/** Lines and sub-categories of the current fabmetal.com.pa; shown only until the lines exist in Medusa. */
const AREAS = [
  { name: "Arquitectura clínica", items: "Elementos hospitalarios · Apoyo y circulación" },
  { name: "Higiene", items: "Lavamanos quirúrgicos · Estaciones de lavado" },
  { name: "Clínico fijo", items: "Mesas clínicas · Camillas clínicas · Mobiliario" },
  { name: "Clínico móvil", items: "Carros de transporte, procedimiento, quirúrgicos y de hospitalización · Atriles y soportes" },
  { name: "Laboratorio", items: "Mesas de trabajo · Almacenamiento · Sistemas especiales" },
  { name: "Patología", items: "Mesas especiales · Superficies sanitarias" },
]

/** Installation photographs from the current fabmetal.com.pa. */
const SPACES = [
  { src: "/images/fabmetal/entorno-quirofano.webp", title: "Quirófanos", alt: "Quirófano revestido en acero inoxidable con gabinetes empotrados" },
  { src: "/images/fabmetal/entorno-laboratorio-isla.webp", title: "Laboratorios", alt: "Isla de trabajo y gabinetes de acero inoxidable en un laboratorio" },
  { src: "/images/fabmetal/entorno-consultorio.webp", title: "Consultorios", alt: "Consultorio con lavamanos, vitrina y gabinete en acero inoxidable" },
  { src: "/images/fabmetal/entorno-laboratorio-gabinetes.webp", title: "Gabinetes y vitrinas", alt: "Pared de gabinetes con puertas de vidrio y mesón de acero inoxidable" },
  { src: "/images/fabmetal/entorno-almacenamiento.webp", title: "Almacenamiento", alt: "Mueble continuo de gavetas, puertas y fregadero en acero inoxidable" },
]

const PROCESS = [
  { title: "Boceto", text: "Recibimos su idea, plano o medidas del espacio." },
  { title: "Ingeniería", text: "Definimos materiales, espesores, uniones y acabados." },
  { title: "Fabricación", text: "Corte, conformado y soldadura TIG en nuestro taller." },
  { title: "Control", text: "Revisamos dimensiones, función y terminaciones." },
  { title: "Instalación", text: "Entregamos e instalamos en sitio." },
]

const arrowLink = "inline-flex items-center gap-1.5 text-[15px] font-semibold text-teal hover:gap-2.5 transition-[gap] duration-300"

/** Section opener: kicker, title, subtitle and an optional link on the right. */
function SectionHead({ kickerText, title, subtitle, link }: { kickerText: string; title: string; subtitle?: string; link?: { href: string; label: string } }) {
  return (
    <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" stagger={0.1}>
      <div className="max-w-2xl">
        <p className="eyebrow text-teal">{kickerText}</p>
        <h2 className="display-md mt-3 text-ink text-balance">{title}</h2>
        {subtitle && <p className="mt-4 text-lg leading-relaxed text-text-2">{subtitle}</p>}
      </div>
      {link && <Link href={link.href} className={`${arrowLink} shrink-0`}>{link.label} <FiArrowRight className="w-4 h-4" /></Link>}
    </Reveal>
  )
}

/** FABMETAL home: workshop hero, what we do, product lines, featured models, custom fabrication, projects, Instagram. */
export default function ShowcaseHome({ lines, products = [], instagram = [], projects = [] }: ShowcaseHomeProps) {
  const ctx = useCategories()
  const parents = lines && lines.length ? lines : ctx.parents

  return (
    <div className="bg-paper text-ink">
      {/* Hero: the workshop photo, full bleed under the header */}
      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-[#0B1A30] pt-[68px] md:min-h-[min(calc(100svh-0px),820px)]">
        <Image src="/images/fabmetal/soldadura-tig.webp" alt="Soldador de FABMETAL uniendo acero inoxidable con soldadura TIG" fill priority sizes="100vw" className="-z-10 object-cover object-[65%_center]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,18,34,0.86)_0%,rgba(8,18,34,0.62)_42%,rgba(8,18,34,0.08)_85%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-[rgba(8,18,34,0.55)] to-transparent" />
        <div className="container-custom w-full pb-16 pt-24 sm:pb-20 lg:pb-24">
          <div className="max-w-[40rem] text-white">
            <p className="text-[15px] font-medium text-[#C9DAF6] animate-rise">Taller de acero inoxidable en Ciudad de Panamá</p>
            <h1 className="display-lg mt-4 text-white text-balance animate-rise" style={{ animationDelay: "80ms" }}>
              Equipamiento médico y piezas a medida en acero inoxidable.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 animate-rise" style={{ animationDelay: "160ms" }}>
              Acero inoxidable 304 y 316 para consultorios, clínicas, hospitales y laboratorios, con soldadura TIG y más de 10 años de oficio. Del boceto a la instalación.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 animate-rise" style={{ animationDelay: "240ms" }}>
              <Link href="/mobiliario" className="btn btn-teal px-7">Ver equipamiento <FiArrowRight className="w-4 h-4" /></Link>
              <Link href="/contacto" className="btn border border-white/45 px-7 text-white hover:bg-white/10">Cotizar proyecto</Link>
            </div>
          </div>
        </div>
      </section>

      {/* What we do: photo beside a short list */}
      <section className="section">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper-3 lg:col-span-5">
            <Image src="/images/fabricacion.webp" alt="Mesón de acero inoxidable en fabricación en el taller de FABMETAL" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal stagger={0.1}>
              <p className="eyebrow text-teal">Lo que hacemos</p>
              <h2 className="display-md mt-3 text-ink text-balance">Un taller propio, dedicado al acero inoxidable.</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-text-2">Equipos durables, fáciles de limpiar y hechos a la medida de cada espacio, con el control de un taller local.</p>
            </Reveal>
            <Reveal as="ul" className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2" stagger={0.08}>
              {CAPABILITIES.map((c) => (
                <li key={c.title} className="border-t border-line pt-5">
                  <c.icon className="h-5 w-5 text-teal" aria-hidden />
                  <h3 className="mt-3 font-display text-lg text-ink">{c.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-text-2">{c.text}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Spaces: installation photographs */}
      <section className="section pt-0">
        <div className="container-custom">
          <SectionHead kickerText="Entornos" title="Espacios que equipamos." subtitle="Mobiliario fijo, revestimientos y equipos que se integran a cada área clínica o de laboratorio." />
          <Reveal className="mt-10 grid gap-4 md:grid-cols-6 md:grid-rows-2" stagger={0.08}>
            {SPACES.map((sp, i) => (
              <figure key={sp.src} className={`group relative overflow-hidden rounded-2xl bg-paper-3 ${i === 0 ? "aspect-[4/3] md:col-span-4 md:row-span-2 md:aspect-auto" : i < 3 ? "aspect-[4/3] md:col-span-2" : "aspect-[16/9] md:col-span-3 md:aspect-[16/8]"}`}>
                <Image src={sp.src} alt={sp.alt} fill sizes={i === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
                <figcaption className="absolute bottom-4 left-5 font-display text-lg text-white">{sp.title}</figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Product lines (from Medusa); the client's areas until the catalogue is loaded */}
      <section className="section pt-0">
        <div className="container-custom">
          {parents.length > 0 ? (
            <>
              <SectionHead kickerText="Equipamiento" title="Líneas de equipamiento" subtitle="Equipos en acero inoxidable para entornos clínicos, de laboratorio y técnicos." link={{ href: "/mobiliario", label: "Ver catálogo" }} />
              <Reveal as="ul" className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
                {parents.map((p) => {
                  const own = p.image && p.image !== DEFAULT_LINE_IMAGE
                  return (
                    <li key={p.handle}>
                      <Link href={`/${p.handle}`} className="group block">
                        <div className={`relative aspect-[4/3] overflow-hidden rounded-xl ${own ? "bg-paper-3" : "bg-teal-soft"}`}>
                          {own ? (
                            <Image src={p.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                          ) : (
                            <span className="absolute inset-0 flex items-end p-6 font-display text-5xl text-teal/25">{p.name}</span>
                          )}
                        </div>
                        <h3 className="mt-4 font-display text-xl text-ink transition-colors group-hover:text-teal">{p.name}</h3>
                        <p className="mt-1 text-[15px] text-text-2 line-clamp-1">{p.children.map((c) => c.name).join(" · ") || p.description}</p>
                      </Link>
                    </li>
                  )
                })}
              </Reveal>
            </>
          ) : (
            <Reveal className="grid gap-10 rounded-2xl bg-paper-2 p-8 sm:p-12 lg:grid-cols-12 lg:gap-16" stagger={0.1}>
              <div className="lg:col-span-5">
                <p className="eyebrow text-teal">Equipamiento</p>
                <h2 className="display-md mt-3 text-ink text-balance">Lo que fabricamos para salud y laboratorio.</h2>
                <p className="mt-4 text-lg leading-relaxed text-text-2">Estamos cargando el catálogo en línea. Pídanos la información del equipo que necesita y se la enviamos.</p>
                <Link href="/contacto" className="btn btn-teal mt-8 px-7">Pedir información <FiArrowRight className="w-4 h-4" /></Link>
              </div>
              <ul className="grid content-start sm:grid-cols-2 sm:gap-x-10 lg:col-span-7">
                {AREAS.map((a) => (
                  <li key={a.name} className="border-b border-line py-5">
                    <span className="block font-display text-xl text-ink">{a.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-text-2">{a.items}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* Featured models (Destacados) */}
      {products.length > 0 && (
        <section className="section pt-0">
          <div className="container-custom">
            <SectionHead kickerText="Destacados" title="Equipos destacados" link={{ href: "/mobiliario", label: "Ver catálogo" }} />
            <Reveal as="ul" className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
              {products.map((p) => (
                <li key={p.id}>
                  <Link href={`/mobiliario/${p.handle}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white transition-transform duration-500 group-hover:-translate-y-0.5">
                      {p.thumbnail && <Image src={p.thumbnail} alt={p.images[0]?.alt || p.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-6 transition-transform duration-700 group-hover:scale-[1.03]" />}
                    </div>
                    <p className="mt-4 text-sm text-text-3">{p.categories[0]?.name || "Equipo"}</p>
                    <h3 className="mt-1 font-display text-lg text-ink group-hover:text-teal transition-colors">{p.title}</h3>
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Custom fabrication: a type-led statement with the five steps */}
      <section className="section bg-paper-2">
        <div className="container-custom">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end" stagger={0.1}>
            <div className="lg:col-span-7">
              <p className="eyebrow text-teal">Fabricación a medida</p>
              <h2 className="display-lg mt-3 text-ink text-balance">Si no existe en catálogo, lo fabricamos.</h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-text-2">Mesones, lavamanos, carros, estructuras y piezas especiales según sus medidas y su uso. Usted aprueba el diseño; nosotros fabricamos e instalamos.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/fabricacion-a-medida" className="btn btn-teal px-7">Ver el proceso</Link>
                <Link href="/contacto" className="btn btn-outline px-7">Enviar planos</Link>
              </div>
            </div>
          </Reveal>
          <Reveal as="ol" className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6" stagger={0.06}>
            {PROCESS.map((s, i) => (
              <li key={s.title} className="relative border-t-2 border-line pt-5">
                <span className="absolute -top-[2px] left-0 h-[2px] w-10 bg-teal" aria-hidden />
                <span className="text-sm font-semibold text-teal tnum">{i + 1}</span>
                <h3 className="mt-1 font-display text-lg text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-text-2">{s.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Projects (only what is published from the Medusa admin for FABMETAL) */}
      {projects.length > 0 && (
        <section className="section">
          <div className="container-custom">
            <SectionHead kickerText="Proyectos" title="Proyectos realizados" subtitle="Trabajos fabricados e instalados por nuestro equipo." link={{ href: "/proyectos", label: "Ver proyectos" }} />
            <Reveal as="ul" className="mt-10 grid gap-8 md:grid-cols-2" stagger={0.1}>
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/proyectos/${p.slug}`} className="group block">
                    <div className="plate plate-color aspect-[16/9] rounded-xl bg-paper-3">
                      {p.cover && <Image src={p.cover} alt={p.coverAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-[1.2s] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]" />}
                    </div>
                    <div className="px-1 pt-4">
                      <p className="text-sm text-text-3">{p.specialty || p.lineLabel}</p>
                      <h3 className="mt-1 font-display text-xl text-ink group-hover:text-teal transition-colors">{p.title}</h3>
                    </div>
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Instagram */}
      <InstagramFeed posts={instagram} handle={INSTAGRAM_HANDLE} url={INSTAGRAM_URL} />
    </div>
  )
}
