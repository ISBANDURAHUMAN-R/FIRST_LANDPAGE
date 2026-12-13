import { LUNAR_FACTS } from '../../data/lunarData'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { RevealText } from '../ui/RevealText'

export function MoonFactsSection() {
  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/[0.08] bg-[#020308]/88 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.24em] text-[#8AB4F8] uppercase">
              02 — Moon Facts
            </p>
            <RevealText
              as="h2"
              text="Orbital scale in stark numbers."
              className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-[#F4F6FA] sm:text-4xl lg:text-5xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA6BA]">
            Every tide, eclipse, and lunar trajectory is governed by four physical constants linking Earth and its natural satellite.
          </p>
        </div>

        {/* Hairline Architectural Telemetry Grid */}
        <div className="mt-14 grid grid-cols-1 border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {LUNAR_FACTS.map((fact, idx) => (
            <div
              key={fact.id}
              className={`flex flex-col justify-between py-8 sm:px-6 lg:py-10 ${
                idx > 0 ? 'border-t border-white/10 sm:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10' : ''} ${
                idx === 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0 lg:border-l' : ''
              } ${idx === 3 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''} ${
                idx === 0 ? 'lg:pl-0' : ''
              } ${idx === 3 ? 'lg:pr-0' : ''}`}
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA6BA]">
                  {fact.label}
                </p>
                <div className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
                  <AnimatedCounter
                    value={fact.value}
                    prefix={fact.prefix}
                    suffix={fact.unit}
                    decimals={fact.decimals ?? 0}
                    displayOverride={fact.displayOverride}
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-[#8AB4F8]">{fact.sublabel}</p>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#9CA6BA]">{fact.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
