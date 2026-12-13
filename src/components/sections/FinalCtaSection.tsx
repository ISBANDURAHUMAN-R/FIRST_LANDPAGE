import { ArrowUpRight } from 'lucide-react'
import { NAV_LINKS } from '../../data/lunarData'
import { RevealText } from '../ui/RevealText'

interface FinalCtaSectionProps {
  onOpenObservatory: () => void
}

export function FinalCtaSection({ onOpenObservatory }: FinalCtaSectionProps) {
  return (
    <section
      id="leap"
      className="relative z-10 flex min-h-[78vh] flex-col justify-between border-t border-white/[0.08] bg-gradient-to-b from-[#020308]/90 via-[#020308]/55 to-[#020308]/95 px-5 pt-28 pb-10 sm:px-8 lg:px-12"
    >
      <div className="mx-auto my-auto flex max-w-4xl flex-col items-center text-center">
        <p className="font-mono text-xs tracking-[0.26em] text-[#8AB4F8] uppercase">
          06 — Beyond Earth
        </p>

        <RevealText
          as="h2"
          text="YOUR NEXT GIANT LEAP STARTS HERE."
          className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F4F6FA] leading-[1.03] sm:text-6xl lg:text-7xl"
        />

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#9CA6BA] sm:text-base">
          Launch the interactive 3D lunar observatory to orbit the Moon freely, shift solar illumination across craters, and inspect humanity’s next landing coordinates.
        </p>

        <button
          type="button"
          onClick={onOpenObservatory}
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#F4F6FA] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#020308] uppercase transition hover:bg-[#dce6f7] cursor-pointer"
        >
          EXPLORE THE UNKNOWN
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Minimal Editorial Footer */}
      <footer className="mx-auto mt-20 flex w-full max-w-7xl flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="font-display text-xs font-semibold tracking-[0.26em] text-[#F4F6FA] uppercase">
            LUNAR
          </span>
          <span className="text-xs text-[#9CA6BA]">· Beyond Earth</span>
        </div>

        <ul className="flex flex-wrap items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.sectionId}>
              <a
                href={link.href}
                className="font-mono text-[11px] tracking-[0.18em] text-[#9CA6BA] uppercase transition-colors hover:text-[#F4F6FA]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="font-mono text-[11px] tracking-[0.12em] text-[#9CA6BA]/75">
          LUNAR TELEMETRY ARCHIVE · 384,400 KM
        </p>
      </footer>
    </section>
  )
}
