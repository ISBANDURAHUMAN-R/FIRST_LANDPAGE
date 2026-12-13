import { useEffect, useRef } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import lunarFarSideImg from '../../assets/images/lunar-far-side.webp'
import { SIDE_COMPARISON } from '../../data/lunarData'
import { RevealText } from '../ui/RevealText'

interface DarkSideSectionProps {
  darkSideMode: boolean
  onToggleDarkSide: (enabled: boolean) => void
}

export function DarkSideSection({ darkSideMode, onToggleDarkSide }: DarkSideSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && darkSideMode) {
            onToggleDarkSide(false)
          }
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [darkSideMode, onToggleDarkSide])

  return (
    <section
      id="dark-side"
      ref={sectionRef}
      className="relative z-10 border-t border-white/[0.08] bg-[#020308]/95 py-24 sm:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Dramatic Visual */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#040711]">
              <img
                src={lunarFarSideImg}
                alt="Heavily cratered lunar far side emerging from pitch-black shadow into silver-blue light"
                loading="lazy"
                decoding="async"
                width={1408}
                height={768}
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020308] via-[#020308]/72 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8AB4F8]">
                    South Pole–Aitken Basin
                  </p>
                  <p className="mt-1 font-display text-base font-medium text-[#F4F6FA]">
                    2,500 km wide · 8.2 km deep
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#9CA6BA]">TIDALLY LOCKED</span>
              </div>
            </div>
          </div>

          {/* Right Narrative + Hemisphere Toggle */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="font-mono text-xs tracking-[0.24em] text-[#8AB4F8] uppercase">
              04 — The Dark Side
            </p>
            <RevealText
              as="h2"
              text="The hidden hemisphere humanity never saw until 1959."
              className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-[#F4F6FA] leading-[1.1] sm:text-4xl lg:text-5xl"
            />
            <p className="mt-5 text-sm leading-relaxed text-[#9CA6BA] sm:text-base">
              Contrary to myth, the far side receives just as much sunlight as the near side—it is dark only to terrestrial eyes and radio waves. Tidally locked in a 1:1 orbital resonance, this rugged hemisphere shields future observatories from every broadcast on Earth.
            </p>

            {/* Interactive 3D Hemisphere Toggle */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleDarkSide(false)}
                aria-pressed={!darkSideMode}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-[0.16em] transition cursor-pointer ${
                  !darkSideMode
                    ? 'bg-[#F4F6FA] text-[#020308] font-semibold'
                    : 'border border-white/15 bg-white/[0.03] text-[#9CA6BA] hover:text-[#F4F6FA]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Near Side
              </button>
              <button
                type="button"
                onClick={() => onToggleDarkSide(true)}
                aria-pressed={darkSideMode}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-[0.16em] transition cursor-pointer ${
                  darkSideMode
                    ? 'border border-[#8AB4F8] bg-[#8AB4F8]/20 text-[#F4F6FA] font-semibold'
                    : 'border border-white/15 bg-white/[0.03] text-[#9CA6BA] hover:text-[#F4F6FA]'
                }`}
              >
                <EyeOff className="h-3.5 w-3.5 text-[#8AB4F8]" aria-hidden="true" />
                Rotate 3D to Far Side
              </button>
            </div>

            {/* Comparative Matrix */}
            <div className="mt-8 border-t border-white/10">
              {SIDE_COMPARISON.map((row) => (
                <div
                  key={row.metric}
                  className="grid grid-cols-1 gap-1 border-b border-white/10 py-3.5 sm:grid-cols-3 sm:items-center sm:gap-4"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA6BA]">
                    {row.metric}
                  </span>
                  <span className="text-xs text-[#9CA6BA]">{row.nearSide}</span>
                  <span className="text-xs font-medium text-[#F4F6FA]">{row.farSide}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
