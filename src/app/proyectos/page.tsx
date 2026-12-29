import type { Metadata } from "next"
import Link from "next/link"
import { FiArrowRight } from "react-icons/fi"
import Reveal from "@/components/ui/Reveal"
import { projectCard, serverGetProjects } from "@/lib/projects"
import ProjectsGrid from "./ProjectsGrid"

export const revalidate = 60

export const metadata: Metadata = {
  title: { absolute: "Proyectos | Fabricación en acero inoxidable en Panamá | FABMETAL" },
  description: "Proyectos de equipamiento médico, de laboratorio y fabricación a medida en acero inoxidable realizados por FABMETAL en Panamá.",
  alternates: { canonical: "/proyectos" },
  openGraph: { images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "FABMETAL" }], title: "Proyectos | FABMETAL", description: "Trabajos fabricados e instalados por FABMETAL en Panamá.", url: "/proyectos", type: "website" },
}

/** Portfolio: published projects from the Medusa admin ("Proyectos"). */
export default async function ProjectsPage() {
  const projects = await serverGetProjects()
  const cards = projects.map(projectCard)

  return (
    <div className="bg-paper pt-28 lg:pt-32 pb-20">
      <div className="container-custom">
        <div className="rule-strong pt-5 grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-teal">Proyectos</p>
            <h1 className="display-lg mt-4 text-ink text-balance">Proyectos realizados.</h1>
          </div>
          <div className="lg:col-span-5 space-y-3 text-base leading-relaxed text-text-2">
            <p>Equipos y piezas en acero inoxidable fabricados e instalados por nuestro equipo en Panamá.</p>
            <p>Fotografías, procesos y soluciones para clínicas, laboratorios y proyectos técnicos.</p>
          </div>
        </div>

        {cards.length > 0 ? (
          <ProjectsGrid projects={cards} />
        ) : (
          <Reveal className="mt-12">
            <div className="card p-8 sm:p-10 text-center">
              <p className="eyebrow text-teal justify-center">Muy pronto</p>
              <h2 className="display-md mt-4 text-ink text-balance">Estamos documentando los primeros proyectos.</h2>
              <p className="subtitle mt-3 mx-auto max-w-xl">Mientras tanto, puede ver los equipos que fabricamos o escribirnos para conocer trabajos realizados en su especialidad.</p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/mobiliario" className="btn btn-teal">Ver equipamiento <FiArrowRight className="w-4 h-4" /></Link>
                <Link href="/contacto" className="link-arrow">Escribirnos</Link>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal className="mt-16">
          <div className="panel p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-teal">Su proyecto</p>
              <h2 className="display-md mt-4 text-ink text-balance">Envíenos el plano del área. Volvemos con una propuesta completa.</h2>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link href="/contacto" className="btn btn-teal">Solicitar propuesta <FiArrowRight className="w-4 h-4" /></Link>
              <Link href="/fabricacion-a-medida" className="link-arrow">Cómo fabricamos</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
