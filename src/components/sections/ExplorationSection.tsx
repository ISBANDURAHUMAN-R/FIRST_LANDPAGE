import { useState } from 'react'
import { ChevronLeft, ChevronRight, Radio } from 'lucide-react'
import lunarExplorationImg from '../../assets/images/lunar-exploration.webp'
import { LUNAR_MISSIONS } from '../../data/lunarData'
import { RevealText } from '../ui/RevealText'

export function ExplorationSection() {
  const [activeIndex, setActiveIndex] = useState(1) // Default focus: Apollo 11
  const mission = LUNAR_MISSIONS[activeIndex]

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + LUNAR_MISSIONS.length) % LUNAR_MISSIONS.length)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % LUNAR_MISSIONS.length)

  return (
    <section
      id="missions"
      className="relative z-10 border-t border-white/[0.08] bg-gradient-to-b from-[#020308]/92 via-[#060A15]/94 to-[#020308]/92 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.24em] text-[#8AB4F8] uppercase">
              03 — Lunar Exploration
            </p>
            <RevealText
              as="h2"
              text="From first impact to permanent polar presence."
              className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-[#F4F6FA] sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous mission"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F4F6FA] transition hover:border-[#8AB4F8]/60 hover:bg-white/[0.08] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next mission"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F4F6FA] transition hover:border-[#8AB4F8]/60 hover:bg-white/[0.08] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Visual Timeline Track */}
        <div
          role="tablist"
          aria-label="Lunar exploration timeline"
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {LUNAR_MISSIONS.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex flex-col items-start rounded-xl border p-4 text-left transition cursor-pointer ${
                  isActive
                    ? 'border-[#8AB4F8]/60 bg-[#8AB4F8]/10'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mb-3 h-1.5 w-8 rounded-full transition-colors ${
                    isActive ? 'bg-[#8AB4F8]' : 'bg-white/15 group-hover:bg-white/35'
                  }`}
                />
                <span className="font-mono text-xs tracking-[0.16em] text-[#8AB4F8]">{item.year}</span>
                <span className="mt-1 font-display text-base font-medium text-[#F4F6FA]">{item.name}</span>
                <span className="mt-0.5 text-xs text-[#9CA6BA] line-clamp-1">{item.agency}</span>
              </button>
            )
          })}
        </div>

        {/* Selected Mission Dossier + Visual */}
        <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A]/85 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px]">
            <img
              src={lunarExplorationImg}
              alt="Autonomous lunar lander and rover wheel tracks stretching across silver regolith toward a crater rim"
              loading="lazy"
              decoding="async"
              width={1408}
              height={768}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#080D1A]/90 hidden lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A] via-transparent to-transparent lg:hidden"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#8AB4F8] uppercase">
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  {mission.year} · {mission.agency}
                </span>
                <span className="font-mono text-xs text-[#9CA6BA]">{mission.coordinates}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F4F6FA] sm:text-3xl">
                {mission.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#dce6f7]">{mission.milestone}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA6BA] sm:text-base">{mission.summary}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA6BA]/70">
                  Landing Region
                </span>
                <span className="mt-1 block font-mono text-xs text-[#F4F6FA]">{mission.landingSite}</span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA6BA]/70">
                  Mission Telemetry
                </span>
                <span className="mt-1 block font-mono text-xs text-[#F4F6FA]">{mission.telemetryNote}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
