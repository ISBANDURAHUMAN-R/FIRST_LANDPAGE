import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import moonTextureUrl from '../../assets/textures/moon_1024.jpg'

export interface MoonTargetPose {
  lat: number
  lon: number
}

interface MoonMeshProps {
  scrollProgressRef: React.MutableRefObject<number>
  targetPose?: MoonTargetPose | null
  darkSideMode?: boolean
  interactive?: boolean
  sunAngleOffset?: number
  reducedMotion?: boolean
}

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  uniform vec3 uColor;
  uniform float uIntensity;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 4.2);
    gl_FragColor = vec4(uColor, fresnel * uIntensity);
  }
`

export function MoonMesh({
  scrollProgressRef,
  targetPose = null,
  darkSideMode = false,
  interactive = false,
  sunAngleOffset = 0,
  reducedMotion = false,
}: MoonMeshProps) {
  const groupRef = useRef<THREE.Group>(null)
  const moonRef = useRef<THREE.Mesh>(null)
  const sunLightRef = useRef<THREE.DirectionalLight>(null)

  const colorMap = useTexture(moonTextureUrl)

  const { diffuseMap, bumpMap, atmosphereMaterial } = useMemo(() => {
    const diff = colorMap.clone()
    diff.colorSpace = THREE.SRGBColorSpace
    diff.anisotropy = 4
    diff.needsUpdate = true

    const bump = colorMap.clone()
    bump.colorSpace = THREE.NoColorSpace
    bump.anisotropy = 4
    bump.needsUpdate = true

    const atmos = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX,
      fragmentShader: ATMOSPHERE_FRAGMENT,
      uniforms: {
        uColor: { value: new THREE.Color('#9ec0f8') },
        uIntensity: { value: 0.2 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      depthWrite: false,
    })

    return { diffuseMap: diff, bumpMap: bump, atmosphereMaterial: atmos }
  }, [colorMap])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = scrollProgressRef.current

    if (groupRef.current) {
      if (interactive) {
        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, dt * 4)
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, dt * 4)
        groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, 0, dt * 4)
        groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, 1.05, dt * 4))
      } else {
        const isCompact = state.viewport.width < 5.6
        const heroX = isCompact ? 0.25 : 1.18
        const heroY = isCompact ? 0.35 : -0.04
        const heroScale = isCompact ? 0.78 : 1.08

        // Scroll-choreographed position & scale across sections
        let targetX = heroX
        let targetY = heroY
        let targetZ = 0
        let targetScale = heroScale

        if (p < 0.16) {
          // Hero -> Lunar World
          const t = p / 0.16
          targetX = THREE.MathUtils.lerp(heroX, isCompact ? -0.4 : -1.65, t)
          targetY = THREE.MathUtils.lerp(heroY, 0.15, t)
          targetZ = THREE.MathUtils.lerp(0, -1.1, t)
          targetScale = THREE.MathUtils.lerp(heroScale, 0.88, t)
        } else if (p < 0.48) {
          // Lunar World -> Facts -> Exploration
          const t = (p - 0.16) / 0.32
          targetX = THREE.MathUtils.lerp(isCompact ? -0.4 : -1.65, isCompact ? 0.45 : 1.85, t)
          targetY = THREE.MathUtils.lerp(0.15, -0.25, t)
          targetZ = THREE.MathUtils.lerp(-1.1, -1.8, t)
          targetScale = THREE.MathUtils.lerp(0.88, 0.72, t)
        } else if (p < 0.74) {
          // Exploration -> Dark Side
          const t = (p - 0.48) / 0.26
          targetX = THREE.MathUtils.lerp(isCompact ? 0.45 : 1.85, isCompact ? -0.35 : -1.35, t)
          targetY = THREE.MathUtils.lerp(-0.25, 0.05, t)
          targetZ = THREE.MathUtils.lerp(-1.8, -0.5, t)
          targetScale = THREE.MathUtils.lerp(0.72, 0.96, t)
        } else {
          // Future -> Final CTA
          const t = (p - 0.74) / 0.26
          targetX = THREE.MathUtils.lerp(isCompact ? -0.35 : -1.35, 0, t)
          targetY = THREE.MathUtils.lerp(0.05, isCompact ? -0.55 : -0.82, t)
          targetZ = THREE.MathUtils.lerp(-0.5, -0.25, t)
          targetScale = THREE.MathUtils.lerp(0.96, isCompact ? 0.9 : 1.15, t)
        }

        // Subtle mouse-responsive parallax
        const pointerX = reducedMotion ? 0 : state.pointer.x * 0.22
        const pointerY = reducedMotion ? 0 : state.pointer.y * 0.16

        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX + pointerX, dt * 3.5)
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY + pointerY, dt * 3.5)
        groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, dt * 3.5)
        groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 3.5))
      }
    }

    if (moonRef.current) {
      if (targetPose) {
        const targetRotY = -(targetPose.lon * Math.PI) / 180 - Math.PI / 2
        const targetRotX = (targetPose.lat * Math.PI) / 180
        moonRef.current.rotation.y = THREE.MathUtils.lerp(moonRef.current.rotation.y, targetRotY, dt * 3.2)
        moonRef.current.rotation.x = THREE.MathUtils.lerp(moonRef.current.rotation.x, targetRotX, dt * 3.2)
      } else if (darkSideMode) {
        const farRotY = Math.PI * 0.85
        moonRef.current.rotation.y = THREE.MathUtils.lerp(moonRef.current.rotation.y, farRotY, dt * 2.4)
        moonRef.current.rotation.x = THREE.MathUtils.lerp(moonRef.current.rotation.x, 0.08, dt * 2.4)
      } else {
        if (!reducedMotion) {
          moonRef.current.rotation.y += dt * (interactive ? 0.035 : 0.048)
        }
        if (!interactive) {
          const scrollTwist = p * Math.PI * 1.15
          const pointerTiltY = reducedMotion ? 0 : state.pointer.x * 0.16
          const pointerTiltX = reducedMotion ? 0 : -state.pointer.y * 0.12
          moonRef.current.rotation.x = THREE.MathUtils.lerp(moonRef.current.rotation.x, 0.12 + pointerTiltX, dt * 3)
          moonRef.current.rotation.z = THREE.MathUtils.lerp(
            moonRef.current.rotation.z,
            -0.08 + pointerTiltY * 0.25 + scrollTwist * 0.05,
            dt * 3
          )
        }
      }
    }

    if (sunLightRef.current) {
      if (interactive) {
        const angle = sunAngleOffset
        sunLightRef.current.position.set(Math.cos(angle) * 8, 2.2, Math.sin(angle) * 8)
      } else {
        // Front-three-quarter solar terminator sweep so craters & highlands catch crisp light
        const angle = darkSideMode ? 2.45 : 0.42 + p * 0.92
        const elevation = THREE.MathUtils.lerp(2.6, 1.1, p)
        sunLightRef.current.position.x = THREE.MathUtils.lerp(sunLightRef.current.position.x, Math.cos(angle) * 8.5, dt * 2.5)
        sunLightRef.current.position.y = THREE.MathUtils.lerp(sunLightRef.current.position.y, elevation, dt * 2.5)
        sunLightRef.current.position.z = THREE.MathUtils.lerp(sunLightRef.current.position.z, Math.sin(angle) * 8.5, dt * 2.5)
      }
    }
  })

  return (
    <>
      <ambientLight intensity={0.09} color="#8ba6d4" />
      <directionalLight ref={sunLightRef} position={[7.7, 2.6, 3.5]} intensity={2.95} color="#f8fafc" />
      {/* Subtle midnight-blue Earthshine fill on the shadow side */}
      <directionalLight position={[-6, -2.5, -4]} intensity={0.34} color="#5885cc" />

      <group ref={groupRef} position={[1.15, -0.05, 0]}>
        <mesh ref={moonRef} castShadow={false} receiveShadow={false}>
          <sphereGeometry args={[2.05, 96, 96]} />
          <meshStandardMaterial
            map={diffuseMap}
            bumpMap={bumpMap}
            bumpScale={0.048}
            roughness={0.94}
            metalness={0.03}
          />
        </mesh>

        {/* Subtle Fresnel exosphere limb scatter */}
        <mesh material={atmosphereMaterial} scale={1.018}>
          <sphereGeometry args={[2.05, 64, 64]} />
        </mesh>
      </group>
    </>
  )
}
