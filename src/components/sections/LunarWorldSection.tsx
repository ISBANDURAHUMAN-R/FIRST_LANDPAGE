import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Mountain } from 'lucide-react'
import lunarSurfaceImg from '../../assets/images/lunar-surface.webp'
import { LUNAR_LANDMARKS, type LunarLandmark } from '../../data/lunarData'
import { RevealText } from '../ui/RevealText'

gsap.registerPlugin(ScrollTrigger)

interface LunarWorldSectionProps {
  activeLandmark: LunarLandmark | null
  onSelectLandmark: (landmark: LunarLandmark | null) => void
}

export function LunarWorldSection({ activeLandmark, onSelectLandmark }: LunarWorldSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    const img = imageRef.current
    if (!el || !img) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.09, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  const current = activeLandmark ?? LUNAR_LANDMARKS[0]

  return (
    <section
      id="explore"
      ref={sectionRef}
      className="relative z-10 border-t border-white/[0.08] bg-[#020308]/68 backdrop-blur-[1px] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.24em] text-[#8AB4F8] uppercase">
              01 — The Lunar World
            </p>
            <RevealText
              as="h2"
              text="Sculpted by four billion years of impact and ancient fire."
              className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-[#F4F6FA] leading-[1.1] sm:text-4xl lg:text-5xl"
            />
          </div>
          <p className="lg:col-span-5 text-sm leading-relaxed text-[#9CA6BA] sm:text-base">
            Without wind, rain, or plate tectonics to erase its past, the lunar surface preserves an unbroken archive of the early solar system—from bright highland ejecta rays to jagged mountain arcs and frozen polar basins.
          </p>
        </div>

        {/* Visual Showcase + Interactive Geological Dossier */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-stretch">
          {/* Cinematic Imagery */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A]">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                ref={imageRef}
                src={lunarSurfaceImg}
                alt="Rugged silver-grey lunar craters and distant mountain peaks under oblique sunlight"
                loading="lazy"
                decoding="async"
                width={1408}
                height={768}
                className="h-full w-full object-cover will-change-transform"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020308] via-transparent to-transparent opacity-85"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8AB4F8]">
                  Surface Morphology
                </p>
                <p className="mt-1 font-display text-lg font-medium text-[#F4F6FA] sm:text-xl">
                  Highlands, Maria &amp; Polar Cold Traps
                </p>
              </div>
              <span className="rounded-full border border-white/15 bg-[#020308]/75 px-3.5 py-1 font-mono text-[11px] text-[#9CA6BA] backdrop-blur-sm">
                REGOLITH DEPTH: 4–15 M
              </span>
            </div>
          </div>

          {/* Interactive Landmark Selector (updates 3D Moon pose) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080D1A]/75 p-6 sm:p-8 backdrop-blur-md">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA6BA]">
                  <Mountain className="h-4 w-4 text-[#8AB4F8]" aria-hidden="true" />
                  Select Region to Orient 3D Moon
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1" role="tablist" aria-label="Lunar geological landmarks">
                {LUNAR_LANDMARKS.map((landmark) => {
                  const isSelected = current.id === landmark.id
                  return (
                    <button
                      key={landmark.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => onSelectLandmark(isSelected ? null : landmark)}
                      className={`group flex items-center justify-between rounded-xl border px-4 py-3 text-left transition cursor-pointer ${
                        isSelected
                          ? 'border-[#8AB4F8]/60 bg-[#8AB4F8]/10 text-[#F4F6FA]'
                          : 'border-white/[0.07] bg-white/[0.02] text-[#9CA6BA] hover:border-white/20 hover:text-[#F4F6FA]'
                      }`}
                    >
                      <div>
                        <span className="block font-display text-sm font-medium text-[#F4F6FA]">
                          {landmark.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] text-[#9CA6BA]">
                          {landmark.regionType}
                        </span>
                      </div>
                      <MapPin
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isSelected ? 'text-[#8AB4F8]' : 'text-white/25 group-hover:text-white/60'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Landmark Telemetry Readout */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8AB4F8]">
                <span>{current.coordinates}</span>
                <span>{current.elevation}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9CA6BA]">{current.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
