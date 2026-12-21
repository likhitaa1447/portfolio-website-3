import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import type { Theme } from '../theme/ThemeContext'

function OrbitalObject({ theme }: { theme: Theme }) {
  const group = useRef<THREE.Group>(null)
  const elapsed = useRef(0)
  const palette = theme === 'light'
    ? { core: '#c4b5fd', cyan: '#0891b2', violet: '#7c3aed' }
    : { core: '#8770c4', cyan: '#78d8e6', violet: '#a68ced' }

  useFrame(({ pointer }, delta) => {
    if (!group.current) return
    elapsed.current += delta
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.x * 0.2 + Math.sin(elapsed.current * 0.14) * 0.08,
      1.8,
      delta,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.y * 0.15 + Math.sin(elapsed.current * 0.11) * 0.04,
      1.8,
      delta,
    )
  })

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.25}>
        <mesh>
          <icosahedronGeometry args={[0.78, 3]} />
          <meshPhysicalMaterial color={palette.core} roughness={0.2} metalness={0.7} clearcoat={1} />
        </mesh>
      </Float>
      <mesh rotation={[0.7, 0.2, -0.5]}>
        <torusGeometry args={[1.3, 0.018, 8, 96]} />
        <meshBasicMaterial color={palette.cyan} transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[1.1, -0.2, 0.4]}>
        <torusGeometry args={[1.55, 0.009, 8, 96]} />
        <meshBasicMaterial color={palette.violet} transparent opacity={0.45} />
      </mesh>
      <pointLight position={[1.2, 1.5, 2]} color={palette.violet} intensity={theme === 'dark' ? 12 : 7} />
    </group>
  )
}

export default function ContactOrb({ theme }: { theme: Theme }) {
  const reduceMotion = useReducedMotion()
  const [isVisible, setIsVisible] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: '80px',
    })
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="contact-orb" ref={containerRef} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 40 }}
        dpr={[1, 1.25]}
        frameloop={reduceMotion || !isVisible ? 'never' : 'always'}
        fallback={<div className="contact-orb-fallback" />}
      >
        <ambientLight intensity={theme === 'dark' ? 0.75 : 1.2} />
        <OrbitalObject theme={theme} />
      </Canvas>
    </div>
  )
}
