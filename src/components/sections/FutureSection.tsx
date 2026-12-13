import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import lunarFutureBaseImg from '../../assets/images/lunar-future-base.webp'
import { FUTURE_INITIATIVES } from '../../data/lunarData'
import { RevealText } from '../ui/RevealText'

gsap.registerPlugin(ScrollTrigger)

export function FutureSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-future-item]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-future-grid]',
            start: 'top 82%',
            once: true,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="future"
      ref={sectionRef}
      className="relative z-10 border-t border-white/[0.08] bg-gradient-to-b from-[#020308] via-[#070B17]/95 to-[#020308] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.24em] text-[#8AB4F8] uppercase">
              05 — Future of Exploration
            </p>
            <RevealText
              as="h2"
              text="Humanity’s first permanent foothold beyond Earth."
              className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-[#F4F6FA] leading-[1.1] sm:text-4xl lg:text-5xl"
            />
          </div>
          <p className="lg:col-span-5 text-sm leading-relaxed text-[#9CA6BA] sm:text-base">
            The next era trades brief flag-and-footprints sorties for sustained habitation: harvesting polar water ice, building sintered regolith shelters, and staging deep-space vessels three days from home.
          </p>
        </div>

        {/* Full-Width Architectural Base Showcase */}
        <div className="mt-12 relative overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A]">
          <img
            src={lunarFutureBaseImg}
            alt="Futuristic modular lunar South Pole research base with vertical solar arrays, astronauts, pressurized rover, and distant Earth"
            loading="lazy"
            decoding="async"
            width={1408}
            height={768}
            className="aspect-[21/10] w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020308] via-[#020308]/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-9">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8AB4F8]">
                South Pole Architecture · Connecting Rim of Shackleton
              </span>
              <p className="mt-1.5 font-display text-xl font-medium text-[#F4F6FA] sm:text-2xl">
                Peaks of Eternal Light &amp; In-Situ Resource Utilization
              </p>
            </div>
            <span className="rounded-full border border-white/15 bg-[#020308]/80 px-4 py-1.5 font-mono text-[11px] text-[#F4F6FA] backdrop-blur-sm">
              SOLAR ILLUMINATION: ~86% ANNUAL
            </span>
          </div>
        </div>

        {/* 4 Structured Engineering Pillars */}
        <div data-future-grid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FUTURE_INITIATIVES.map((item) => (
            <article
              key={item.id}
              data-future-item
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080D1A]/65 p-6 sm:p-8 transition-colors hover:border-white/20"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em]">
                  <span className="text-[#8AB4F8]">{item.code}</span>
                  <span className="text-[#9CA6BA]">{item.horizon}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-medium text-[#F4F6FA] sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA6BA]">{item.summary}</p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {item.specs.map((spec) => (
                  <li
                    key={spec}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#dce6f7]"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
