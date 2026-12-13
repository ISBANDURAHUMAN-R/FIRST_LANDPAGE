import { useEffect, useRef, useState } from 'react'
import { Menu, X, Orbit } from 'lucide-react'
import { NAV_LINKS } from '../../data/lunarData'

interface NavbarProps {
  activeSection: string
  scrollProgress: number
  onOpenObservatory: () => void
}

export function Navbar({ activeSection, scrollProgress, onOpenObservatory }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    closeButtonRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#020308]/80 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-[#020308]/80 via-[#020308]/30 to-transparent'
      }`}
    >
      {/* Top 1px orbital scroll progress hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#8AB4F8]/60 via-[#F4F6FA] to-[#8AB4F8]/40 origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})` }}
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#home"
          className="group inline-flex items-center gap-3 text-sm font-semibold tracking-[0.28em] text-[#F4F6FA] uppercase focus-visible:rounded"
        >
          <span
            aria-hidden="true"
            className="relative flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] transition-colors group-hover:border-[#8AB4F8]/60"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#F4F6FA] shadow-[inset_-3px_-1px_0_0_#020308]" />
          </span>
          <span>LUNAR</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.sectionId
              return (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    className={`relative py-1.5 text-xs font-medium tracking-[0.2em] transition-colors ${
                      isActive ? 'text-[#F4F6FA]' : 'text-[#9CA6BA] hover:text-[#F4F6FA]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-[#8AB4F8]"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={onOpenObservatory}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] font-mono tracking-[0.16em] text-[#F4F6FA] uppercase transition hover:border-[#8AB4F8]/60 hover:bg-[#8AB4F8]/10 cursor-pointer"
          >
            <Orbit className="h-3.5 w-3.5 text-[#8AB4F8]" aria-hidden="true" />
            3D Observatory
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F4F6FA] md:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#020308]/95 backdrop-blur-xl px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold tracking-[0.28em] text-[#F4F6FA]">LUNAR</span>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F4F6FA]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-12 flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block font-display text-3xl font-medium tracking-[0.12em] text-[#F4F6FA] hover:text-[#8AB4F8] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenObservatory()
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#8AB4F8]/40 bg-[#8AB4F8]/10 px-6 py-3.5 text-xs font-mono tracking-[0.18em] text-[#F4F6FA] uppercase"
            >
              <Orbit className="h-4 w-4 text-[#8AB4F8]" aria-hidden="true" />
              Launch 3D Observatory
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
