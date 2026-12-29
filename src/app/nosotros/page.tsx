import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { FiArrowRight } from "react-icons/fi"
import Reveal from "@/components/ui/Reveal"
import { SECTORS } from "@/lib/catalog"

export const metadata: Metadata = {
  title: { absolute: "Nosotros | Fabricante en Acero Inoxidable en Panamá | FABMETAL" },
  description: "FABMETAL es un taller panameño especializado en soldadura TIG y fabricación en acero inoxidable: equipamiento médico, de laboratorio y soluciones a medida.",
  alternates: { canonical: "/nosotros" },
  openGraph: {
    title: "Nosotros | Fabricante en Acero Inoxidable en Panamá | FABMETAL",
    description: "Taller panameño especializado en soldadura TIG y fabricación en acero inoxidable, del boceto a la instalación.",
    url: "/nosotros",
    type: "website",
  },
}

const WHAT = [
  { n: "01", title: "Equipamiento médico", text: "Mesas, camillas, carros, lavamanos quirúrgicos y mobiliario clínico en acero inoxidable.", cta: "Ver equipamiento", href: "/mobiliario" },
  { n: "02", title: "Laboratorio y patología", text: "Mesas de trabajo, almacenamiento, superficies sanitarias y sistemas especiales.", cta: "Ver catálogo", href: "/mobiliario" },
  { n: "03", title: "Fabricación a medida", text: "Piezas, estructuras y equipos especiales según sus planos, medidas y uso.", cta: "Conocer el proceso", href: "/fabricacion-a-medida" },
]

/** Mission and vision paraphrased from the current fabmetal.com.pa; confirm final wording with the client. */
const VALUES = [
  { title: "Misión", text: "Ofrecer soluciones en acero inoxidable de calidad y confianza, cumpliendo y superando las expectativas de cada cliente." },
  { title: "Visión", text: "Ser una marca reconocida a nivel nacional por la calidad de su fabricación y su servicio." },
  { title: "Especialidad", text: "Soldadura TIG en acero inoxidable, con experiencia en todo tipo de aceros y metales." },
  { title: "Servicio", text: "Atención personalizada y flexible, del primer boceto hasta la instalación final." },
]

export default function AboutPage() {
  return (
    <div className="bg-paper pt-28 lg:pt-36">
      <div className="container-custom">
        <div className="rule-strong pt-5 grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-teal">Nosotros</p>
            <h1 className="display-lg mt-4 text-ink text-balance">Un taller panameño especializado en acero inoxidable.</h1>
          </div>
          <div className="lg:col-span-5 text-base leading-relaxed text-text-2 space-y-4">
            <p>FABMETAL es una fábrica en crecimiento en Ciudad de Panamá, especializada en soldadura TIG. Nuestro equipo cuenta con más de 10 años de experiencia en soldadura especializada, principalmente en acero inoxidable.</p>
            <p>Trabajamos todo tipo de acero y metal, y acompañamos cada proyecto desde el boceto hasta la instalación final, con un servicio personalizado y flexible.</p>
          </div>
        </div>

        <Reveal className="mt-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-line">
            <Image src="/images/fabricacion.webp" alt="Soldadura TIG de una mesa de acero inoxidable en el taller de FABMETAL, Ciudad de Panamá" fill sizes="(max-width: 1320px) 100vw, 1280px" className="object-cover" priority />
            <div className="absolute bottom-0 left-0 bg-[#0E2240] px-5 py-4 text-white">
              <p className="font-display text-3xl font-extrabold">+10 años</p>
              <p className="text-xs uppercase tracking-[0.16em] text-white/70">en soldadura especializada</p>
            </div>
          </div>
        </Reveal>
      </div>

      <section className="section">
        <div className="container-custom grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Reveal><p className="eyebrow text-teal">Qué hacemos</p><h2 className="display-md mt-4 text-ink">Equipos y piezas que se usan todos los días.</h2></Reveal>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
            {WHAT.map((w, i) => (
              <Reveal key={w.n} delay={i * 0.06} distance={16} className="bg-paper-2">
                <Link href={w.href} className="group flex h-full flex-col p-6">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-teal">{w.n}</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink group-hover:text-teal transition-colors">{w.title}</h3>
                  <p className="mt-2 text-sm text-text-2 leading-relaxed">{w.text}</p>
                  <span className="mt-auto pt-5 link-arrow !text-sm">{w.cta}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="container-custom grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Reveal><p className="eyebrow text-teal">Quiénes somos</p><h2 className="display-md mt-4 text-ink">Calidad, confianza y oficio.</h2></Reveal>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05} distance={14}>
                <div className="border-t-2 border-teal py-6">
                  <h3 className="font-display text-xl font-bold text-ink">{v.title}</h3>
                  <p className="mt-2 body-lg text-text-2">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-custom">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow text-teal justify-center">Sectores</p>
              <h2 className="display-md mt-4 text-ink">Fabricamos en Panamá para quienes exigen precisión.</h2>
              <p className="subtitle">Clínicas, hospitales, laboratorios y proyectos técnicos confían en nuestro taller para equipos durables, higiénicos y bien terminados.</p>
            </div>
          </Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {SECTORS.map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <Link href="/contacto" className="btn btn-teal">Hablar con nosotros <FiArrowRight className="w-4 h-4" /></Link>
            <Link href="/fabricacion-a-medida" className="link-arrow">Fabricación a medida</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
