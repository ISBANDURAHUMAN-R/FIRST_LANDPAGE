import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react'
import { RevealText } from '../ui/RevealText'

interface HeroSectionProps {
  onOpenObservatory: () => void
}

export function HeroSection({ onOpenObservatory }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-stagger]',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.28,
          ease: 'power3.out',
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between px-5 pt-24 pb-8 sm:px-8 lg:px-12"
    >
      {/* Radial legibility veil behind left typography without obscuring 3D Moon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_52%,rgba(2,3,8,0.82)_0%,rgba(2,3,8,0.45)_46%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl py-12 lg:py-20">
        <div className="max-w-2xl">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#8AB4F8]" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#9CA6BA] uppercase">
              Earth–Moon System · 384,400 km
            </span>
          </div>

          <RevealText
            as="h1"
            text="THE MOON IS CALLING."
            trigger="load"
            delay={0.12}
            className="mt-7 font-display text-5xl font-semibold tracking-[-0.035em] text-[#F4F6FA] leading-[0.98] sm:text-6xl lg:text-[5.25rem]"
          />

          <p
            data-hero-stagger
            className="mt-6 max-w-lg text-base leading-relaxed text-[#9CA6BA] sm:text-lg"
          >
            A world beyond imagination. A journey beyond Earth.
          </p>

          <div data-hero-stagger className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#explore"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F4F6FA] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#020308] uppercase transition hover:bg-[#dce6f7]"
            >
              <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
              EXPLORE THE MOON
            </a>

            <button
              type="button"
              onClick={onOpenObservatory}
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F4F6FA] uppercase backdrop-blur-sm transition hover:border-[#8AB4F8]/60 hover:bg-white/[0.08] cursor-pointer"
            >
              DISCOVER MORE
              <ArrowUpRight className="h-4 w-4 text-[#8AB4F8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Strip + Smooth Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between border-t border-white/10 pt-5">
        <div className="hidden sm:flex items-center gap-8 font-mono text-[11px] tracking-[0.16em] text-[#9CA6BA]">
          <div>
            <span className="block text-[10px] text-[#9CA6BA]/60">MEAN ALBEDO</span>
            <span className="text-[#F4F6FA]">0.136 BOND</span>
          </div>
          <div>
            <span className="block text-[10px] text-[#9CA6BA]/60">ESCAPE VELOCITY</span>
            <span className="text-[#F4F6FA]">2.38 KM/S</span>
          </div>
          <div>
            <span className="block text-[10px] text-[#9CA6BA]/60">SURFACE TEMP</span>
            <span className="text-[#F4F6FA]">100 K — 390 K</span>
          </div>
        </div>

        <a
          href="#explore"
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#9CA6BA] uppercase transition-colors hover:text-[#F4F6FA]"
        >
          <span>Scroll to descend</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-[#8AB4F8]/60">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#F4F6FA]" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  )
}
