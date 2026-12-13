import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { LunarLandmark } from './data/lunarData'
import { Navbar } from './components/ui/Navbar'
import { HeroSection } from './components/sections/HeroSection'
import { LunarWorldSection } from './components/sections/LunarWorldSection'
import { MoonFactsSection } from './components/sections/MoonFactsSection'
import { ExplorationSection } from './components/sections/ExplorationSection'
import { DarkSideSection } from './components/sections/DarkSideSection'
import { FutureSection } from './components/sections/FutureSection'
import { FinalCtaSection } from './components/sections/FinalCtaSection'

gsap.registerPlugin(ScrollTrigger)

const MoonCanvas = lazy(() =>
  import('./components/three/MoonCanvas').then((m) => ({ default: m.MoonCanvas }))
)
const MoonObservatoryModal = lazy(() =>
  import('./components/ui/MoonObservatoryModal').then((m) => ({ default: m.MoonObservatoryModal }))
)

export default function App() {
  const scrollProgressRef = useRef(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const [activeLandmark, setActiveLandmark] = useState<LunarLandmark | null>(null)
  const [darkSideMode, setDarkSideMode] = useState(false)
  const [observatoryOpen, setObservatoryOpen] = useState(false)

  // GSAP ScrollTrigger drives both the 3D Moon choreography and the top hairline progress
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress
        setScrollProgress(self.progress)
      },
    })

    return () => {
      trigger.kill()
    }
  }, [])

  // Active navigation highlight via IntersectionObserver
  useEffect(() => {
    const sectionToNav: Record<string, string> = {
      home: 'home',
      explore: 'explore',
      about: 'about',
      missions: 'missions',
      'dark-side': 'explore',
      future: 'missions',
      leap: 'home',
    }
    const ids = Object.keys(sectionToNav)
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const id = visible[0]?.target?.id
        if (id && sectionToNav[id]) {
          setActiveSection(sectionToNav[id])
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const targetPose = activeLandmark ? { lat: activeLandmark.lat, lon: activeLandmark.lon } : null

  return (
    <div className="relative min-h-screen bg-[#020308] text-[#F4F6FA] lunar-grid-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#F4F6FA] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#020308]"
      >
        Skip to content
      </a>

      {/* Fixed Persistent 3D Lunar Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-full w-full bg-[radial-gradient(circle_at_68%_45%,rgba(148,163,184,0.14),rgba(8,13,26,0.9)_45%,#020308_80%)]"
            />
          }
        >
          <MoonCanvas
            scrollProgressRef={scrollProgressRef}
            targetPose={targetPose}
            darkSideMode={darkSideMode}
            className="h-full w-full"
          />
        </Suspense>
      </div>

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenObservatory={() => setObservatoryOpen(true)}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection onOpenObservatory={() => setObservatoryOpen(true)} />
        <LunarWorldSection
          activeLandmark={activeLandmark}
          onSelectLandmark={(lm) => {
            setDarkSideMode(false)
            setActiveLandmark(lm)
          }}
        />
        <MoonFactsSection />
        <ExplorationSection />
        <DarkSideSection
          darkSideMode={darkSideMode}
          onToggleDarkSide={(enabled) => {
            if (enabled) setActiveLandmark(null)
            setDarkSideMode(enabled)
          }}
        />
        <FutureSection />
        <FinalCtaSection onOpenObservatory={() => setObservatoryOpen(true)} />
      </main>

      {observatoryOpen && (
        <Suspense fallback={null}>
          <MoonObservatoryModal
            isOpen={observatoryOpen}
            onClose={() => setObservatoryOpen(false)}
            initialLandmark={activeLandmark}
          />
        </Suspense>
      )}
    </div>
  )
}
