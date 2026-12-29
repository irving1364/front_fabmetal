/**
 * Static catalogue helpers (forked from the KARVEN storefront).
 *
 * The category tree lives in Medusa as product categories (lines marked for FABMETAL in the admin)
 * and is loaded at runtime through `CategoriesProvider` (see src/lib/categories.ts).
 */

/** Where FABMETAL's equipment is installed; used for copy, not as a taxonomy. */
export const SECTORS = ["Hospitales", "Clínicas", "Laboratorios", "Patología", "Veterinarias", "Proyectos técnicos"]
