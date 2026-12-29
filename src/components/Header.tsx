"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { FiMenu, FiX, FiShoppingBag, FiArrowUpRight, FiSun, FiMoon, FiChevronDown, FiPhone, FiMail, FiInstagram } from "react-icons/fi"
import { useCart } from "@/context/CartContext"
import { useCategories } from "@/context/CategoriesContext"
import FamilyIcon from "@/components/ui/FamilyIcon"
import { useTheme, setTheme } from "@/lib/theme"
import { BRAND, instagramUrl, whatsappUrl } from "@/lib/brand"

const CATALOG = "/mobiliario"

const NAV_LINKS = [
  { href: "/fabricacion-a-medida", label: "Fabricación a medida" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
]

/**
 * FABMETAL header: a navy utility strip (contact data, hidden on scroll) above a full-width solid bar
 * with the round logo, an "Equipamiento" dropdown listing the product lines from Medusa, and the CTA.
 * Deliberately different from KARVEN's floating glass pill.
 */
export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropOpen, setIsDropOpen] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const { openCart, itemCount } = useCart()
  const { parents } = useCategories()
  const pathname = usePathname()
  const theme = useTheme()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isMenuOpen])

  useEffect(() => {
    if (!isDropOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsDropOpen(false) }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isDropOpen])

  const close = () => { setIsMenuOpen(false); setIsDropOpen(false) }
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light")
  const openDrop = () => { if (closeTimer.current) window.clearTimeout(closeTimer.current); setIsDropOpen(true) }
  const scheduleClose = () => { closeTimer.current = window.setTimeout(() => setIsDropOpen(false), 140) }

  const catalogActive = pathname.startsWith(CATALOG)
  const itemClass = (active: boolean) =>
    `relative px-3 py-2 text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors after:absolute after:left-3 after:right-3 after:-bottom-[13px] after:h-[3px] after:bg-teal after:transition-transform after:origin-left ${active ? "text-ink after:scale-x-100" : "text-text-2 hover:text-ink after:scale-x-0 hover:after:scale-x-100"}`

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility strip */}
      <div className={`hidden md:block overflow-hidden bg-[#16325A] text-white/85 transition-[height] duration-300 ${isScrolled ? "h-0" : "h-8"}`}>
        <div className="container-custom flex h-8 items-center justify-between text-[11.5px] tracking-wide">
          <p className="font-mono uppercase tracking-[0.16em] text-white/70">{BRAND.tagline} · Soldadura TIG · Panamá</p>
          <div className="flex items-center gap-5">
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white tnum"><FiPhone className="w-3 h-3" />{BRAND.phoneDisplay}</a>
            <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-1.5 hover:text-white"><FiMail className="w-3 h-3" />{BRAND.email}</a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white" aria-label="Instagram"><FiInstagram className="w-3 h-3" />@{BRAND.instagram}</a>
          </div>
        </div>
      </div>
      <div className={`border-b transition-[background-color,box-shadow,border-color] duration-300 ${isScrolled || isMenuOpen || isDropOpen ? "bg-paper-2/95 backdrop-blur-md border-line shadow-[0_10px_30px_-20px_rgba(10,20,40,0.35)]" : "bg-paper-2 border-line"}`}>
      <div className="container-custom">
        <div className="relative flex items-center justify-between h-[60px]">
          <Link href="/" onClick={close} className="relative z-10 flex items-center gap-2.5" aria-label={`${BRAND.name}, inicio`}>
            <span className="relative block w-9 h-9">
              <Image src={theme === "light" ? BRAND.logo.color : BRAND.logo.white} alt="" fill className="object-contain" sizes="36px" priority />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[19px] font-extrabold tracking-[0.04em] text-ink">FABMETAL</span>
              <span className="hidden sm:block mt-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-text-3">Acero inoxidable</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Principal">
            {/* Mobiliario: link to the catalogue + dropdown with the product lines */}
            <div className="relative" onMouseEnter={openDrop} onMouseLeave={scheduleClose}>
              <div className={`flex items-center ${itemClass(catalogActive || isDropOpen)} !px-0`}>
                <Link href={CATALOG} onClick={close} className="pl-3 py-0.5">Equipamiento</Link>
                <button
                  onClick={() => setIsDropOpen((v) => !v)}
                  onFocus={openDrop}
                  aria-haspopup="menu"
                  aria-expanded={isDropOpen}
                  aria-label="Ver líneas de equipamiento"
                  className="px-2 py-1 -mr-1"
                >
                  <FiChevronDown className={`w-3.5 h-3.5 transition-transform ${isDropOpen ? "rotate-180" : ""}`} />
                </button>
              </div>
              <div
                className={`absolute left-0 top-full pt-[13px] w-72 transition-all duration-200 ${isDropOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 pointer-events-none"}`}
                role="menu"
                onFocus={openDrop}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) scheduleClose() }}
              >
                <div className="bg-paper-2 border border-line border-t-[3px] border-t-teal rounded-b-lg p-2 shadow-[0_24px_50px_-24px_rgba(10,20,40,0.45)]">
                  <ul className="grid gap-1">
                    {parents.map((p) => (
                      <li key={p.handle} role="none">
                        <Link
                          role="menuitem"
                          href={`/${p.handle}`}
                          onClick={close}
                          className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-ink hover:bg-tint/[0.05] transition-colors"
                        >
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-teal-soft text-teal shrink-0"><FamilyIcon name={p.line} className="w-[18px] h-[18px]" /></span>
                          <span>{p.name}</span>
                        </Link>
                      </li>
                    ))}
                    {parents.length === 0 && <li className="px-3 py-2.5 text-sm text-text-3">Cargando líneas…</li>}
                  </ul>
                  <Link href={CATALOG} onClick={close} role="menuitem" className="mt-1 flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-teal border-t border-line hover:bg-tint/[0.05]">
                    Ver todo el equipamiento <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + "/")
              return (
                <Link key={link.href} href={link.href} onClick={close} className={itemClass(active)}>
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-1">
            <button onClick={toggleTheme} className="p-2.5 rounded-lg text-text-2 hover:text-ink hover:bg-tint/[0.05] transition-colors" aria-label={theme === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}>
              {theme === "light" ? <FiMoon className="w-[17px] h-[17px]" /> : <FiSun className="w-[17px] h-[17px]" />}
            </button>
            <button onClick={openCart} className="relative p-2.5 rounded-lg text-text-2 hover:text-ink hover:bg-tint/[0.05] transition-colors" aria-label="Abrir cotización">
              <FiShoppingBag className="w-[18px] h-[18px]" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-teal text-paper text-[10px] font-bold flex items-center justify-center tnum">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </button>
            <Link href="/contacto" className="hidden lg:inline-flex btn btn-teal text-[13px] py-2.5 px-4 ml-2 uppercase tracking-[0.06em]">
              Solicitar cotización <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              className="relative z-10 lg:hidden p-2.5 rounded-lg text-ink hover:bg-tint/[0.05]"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-0 -z-10 bg-paper/95 backdrop-blur-xl transition-opacity duration-400 lg:hidden overflow-y-auto ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="container-custom pt-24 pb-10">
          <Link href={CATALOG} onClick={close} className="flex items-center justify-between font-display text-4xl text-ink py-4 border-b border-line animate-rise" style={{ animationDelay: "60ms" }}>
            Equipamiento <FiArrowUpRight className="w-5 h-5 text-text-3" />
          </Link>
          <ul className="py-3 border-b border-line space-y-1 animate-rise" style={{ animationDelay: "100ms" }}>
            {parents.map((p) => (
              <li key={p.handle}>
                <Link href={`/${p.handle}`} onClick={close} className="flex items-center gap-3 py-2 text-base text-text-2 hover:text-ink">
                  <FamilyIcon name={p.line} className="w-5 h-5 text-teal" />
                  <span>{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="flex items-center justify-between font-display text-4xl text-ink py-4 border-b border-line animate-rise"
              style={{ animationDelay: `${160 + i * 60}ms` }}
            >
              {link.label} <FiArrowUpRight className="w-5 h-5 text-text-3" />
            </Link>
          ))}
          <Link href="/contacto" onClick={close} className="btn btn-teal mt-10 w-full">Solicitar cotización</Link>
        </div>
      </div>
    </header>
  )
}
