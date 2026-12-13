import { Component, Suspense, type ReactNode, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { CosmicParticles } from './CosmicParticles'
import { MoonMesh, type MoonTargetPose } from './MoonMesh'

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="h-full w-full bg-[radial-gradient(circle_at_68%_45%,rgba(148,163,184,0.18),rgba(8,13,26,0.92)_42%,#020308_78%)]"
        />
      )
    }
    return this.props.children
  }
}

interface MoonCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>
  targetPose?: MoonTargetPose | null
  darkSideMode?: boolean
  interactive?: boolean
  sunAngleOffset?: number
  className?: string
}

export function MoonCanvas({
  scrollProgressRef,
  targetPose = null,
  darkSideMode = false,
  interactive = false,
  sunAngleOffset = 0,
  className = '',
}: MoonCanvasProps) {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <div className={className} aria-hidden={!interactive}>
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 150 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <Stars
              radius={60}
              depth={40}
              count={interactive ? 2400 : 2000}
              factor={4.6}
              saturation={0.08}
              fade
              speed={reducedMotion ? 0 : 0.45}
            />
            <CosmicParticles count={interactive ? 260 : 180} reducedMotion={reducedMotion} />
            <MoonMesh
              scrollProgressRef={scrollProgressRef}
              targetPose={targetPose}
              darkSideMode={darkSideMode}
              interactive={interactive}
              sunAngleOffset={sunAngleOffset}
              reducedMotion={reducedMotion}
            />
            {interactive && (
              <OrbitControls
                enablePan={false}
                enableZoom
                minDistance={3.3}
                maxDistance={9.5}
                enableDamping
                dampingFactor={0.06}
                rotateSpeed={0.65}
              />
            )}
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}
