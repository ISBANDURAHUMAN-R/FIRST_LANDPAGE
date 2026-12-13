import { useEffect, useRef, useState } from 'react'
import { Compass, RotateCcw, Sun, X } from 'lucide-react'
import { LUNAR_LANDMARKS, type LunarLandmark } from '../../data/lunarData'
import { MoonCanvas } from '../three/MoonCanvas'

interface MoonObservatoryModalProps {
  isOpen: boolean
  onClose: () => void
  initialLandmark?: LunarLandmark | null
}

const SOLAR_PHASES = [
  { id: 'crescent', label: 'Waxing Crescent', angle: -1.35 },
  { id: 'quarter', label: 'First Quarter', angle: -0.45 },
  { id: 'full', label: 'Full Illumination', angle: 0.9 },
  { id: 'farside', label: 'Far-Side Light', angle: 2.55 },
] as const

export function MoonObservatoryModal({ isOpen, onClose, initialLandmark = null }: MoonObservatoryModalProps) {
  const [selectedLandmark, setSelectedLandmark] = useState<LunarLandmark | null>(initialLandmark)
  const [phaseIdx, setPhaseIdx] = useState(1)
  const scrollProgressRef = useRef(0)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const activePhase = SOLAR_PHASES[phaseIdx]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="observatory-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#020308]/95 backdrop-blur-xl"
    >
      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8AB4F8]">
            Interactive 3D Observatory
          </p>
          <h2 id="observatory-title" className="font-display text-lg font-medium text-[#F4F6FA] sm:text-xl">
            Lunar Orbital Inspector
          </h2>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close 3D Observatory"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F4F6FA] transition hover:border-[#8AB4F8]/60 hover:bg-white/[0.08] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Viewport + Telemetry Controls */}
      <div className="relative flex-1 overflow-hidden">
        <MoonCanvas
          scrollProgressRef={scrollProgressRef}
          targetPose={selectedLandmark ? { lat: selectedLandmark.lat, lon: selectedLandmark.lon } : null}
          interactive
          sunAngleOffset={activePhase.angle}
          className="h-full w-full cursor-grab active:cursor-grabbing"
        />

        {/* Subtle HUD Instructions */}
        <div className="pointer-events-none absolute left-5 top-5 hidden rounded-lg border border-white/10 bg-[#080D1A]/75 px-3.5 py-2 backdrop-blur-md sm:block">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#9CA6BA]">
            DRAG TO ORBIT · SCROLL TO ZOOM
          </p>
        </div>

        {/* Selected Landmark Readout */}
        {selectedLandmark && (
          <div className="pointer-events-auto absolute right-5 top-5 max-w-xs rounded-xl border border-white/10 bg-[#080D1A]/85 p-4 backdrop-blur-md">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8AB4F8]">
                  {selectedLandmark.coordinates}
                </p>
                <h3 className="mt-1 font-display text-base font-medium text-[#F4F6FA]">
                  {selectedLandmark.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLandmark(null)}
                aria-label="Clear landmark lock"
                className="rounded-md p-1 text-[#9CA6BA] hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#9CA6BA]">{selectedLandmark.summary}</p>
            <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-2.5 font-mono text-[11px] text-[#F4F6FA]">
              <span>Ø {selectedLandmark.diameter}</span>
              <span className="text-[#9CA6BA]">{selectedLandmark.elevation}</span>
            </div>
          </div>
        )}

        {/* Bottom Control Dock */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
          {/* Landmarks */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#080D1A]/85 p-2 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9CA6BA]">
              <Compass className="h-3.5 w-3.5 text-[#8AB4F8]" aria-hidden="true" />
              Target
            </span>
            {LUNAR_LANDMARKS.map((lm) => {
              const active = selectedLandmark?.id === lm.id
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => setSelectedLandmark(active ? null : lm)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#F4F6FA] text-[#020308]'
                      : 'bg-white/[0.04] text-[#9CA6BA] hover:bg-white/[0.1] hover:text-[#F4F6FA]'
                  }`}
                >
                  {lm.name}
                </button>
              )
            })}
          </div>

          {/* Solar Phase */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#080D1A]/85 p-2 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9CA6BA]">
              <Sun className="h-3.5 w-3.5 text-[#8AB4F8]" aria-hidden="true" />
              Phase
            </span>
            {SOLAR_PHASES.map((phase, idx) => {
              const active = idx === phaseIdx
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setPhaseIdx(idx)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'border border-[#8AB4F8]/50 bg-[#8AB4F8]/20 text-[#F4F6FA]'
                      : 'bg-white/[0.04] text-[#9CA6BA] hover:bg-white/[0.1] hover:text-[#F4F6FA]'
                  }`}
                >
                  {phase.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
