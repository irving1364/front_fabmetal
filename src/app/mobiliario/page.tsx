import type { Metadata } from "next"
import { Suspense } from "react"
import CatalogView from "./CatalogView"
import { serverGetProducts } from "@/lib/medusa-server"

export const revalidate = 300

export const metadata: Metadata = {
  title: "Equipamiento",
  description:
    "Catálogo de equipamiento médico y de laboratorio en acero inoxidable: mesas, camillas, carros, lavamanos quirúrgicos, mesones y almacenamiento. Fabricado en Panamá por FABMETAL.",
  alternates: { canonical: "/mobiliario" },
}

export default async function CataloguePage() {
  const products = await serverGetProducts({ limit: 200 })
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <CatalogView initialProducts={products} />
    </Suspense>
  )
}
