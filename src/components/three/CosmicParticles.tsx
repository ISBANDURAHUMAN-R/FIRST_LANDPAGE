import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CosmicParticlesProps {
  count?: number
  reducedMotion?: boolean
}

export function CosmicParticles({ count = 220, reducedMotion = false }: CosmicParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const silver = new THREE.Color('#dbe4f5')
    const earthshine = new THREE.Color('#8ab4f8')

    // Deterministic pseudo-random distribution so renders stay consistent
    let seed = 42
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296
      return seed / 4294967296
    }

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 5 + rand() * 18
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(2 * rand() - 1)

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      pos[i3 + 2] = radius * Math.cos(phi) - 4

      const c = rand() > 0.72 ? earthshine : silver
      const brightness = 0.45 + rand() * 0.55
      col[i3] = c.r * brightness
      col[i3 + 1] = c.g * brightness
      col[i3 + 2] = c.b * brightness
    }

    return { positions: pos, colors: col }
  }, [count])

  useFrame(({ clock, pointer }) => {
    if (!pointsRef.current || reducedMotion) return
    const t = clock.getElapsedTime()
    pointsRef.current.rotation.y = t * 0.012 + pointer.x * 0.04
    pointsRef.current.rotation.x = Math.sin(t * 0.008) * 0.04 - pointer.y * 0.03
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.068}
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        vertexColors
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
