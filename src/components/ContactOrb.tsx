import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import * as THREE from 'three'

function OrbitalObject() {
  const group = useRef<THREE.Group>(null)

  useFrame(({ pointer }, delta) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.25, 2, delta)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.18, 2, delta)
  })

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.25}>
        <mesh>
          <icosahedronGeometry args={[0.78, 3]} />
          <meshPhysicalMaterial color="#8770c4" roughness={0.2} metalness={0.7} clearcoat={1} />
        </mesh>
      </Float>
      <mesh rotation={[0.7, 0.2, -0.5]}>
        <torusGeometry args={[1.3, 0.018, 8, 96]} />
        <meshBasicMaterial color="#78d8e6" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[1.1, -0.2, 0.4]}>
        <torusGeometry args={[1.55, 0.009, 8, 96]} />
        <meshBasicMaterial color="#a68ced" transparent opacity={0.45} />
      </mesh>
      <pointLight position={[1.2, 1.5, 2]} color="#9b7aff" intensity={12} />
    </group>
  )
}

export default function ContactOrb() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="contact-orb" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 40 }}
        dpr={[1, 1.25]}
        frameloop={reduceMotion ? 'demand' : 'always'}
        fallback={<div className="contact-orb-fallback" />}
      >
        <ambientLight intensity={0.75} />
        <OrbitalObject />
      </Canvas>
    </div>
  )
}
