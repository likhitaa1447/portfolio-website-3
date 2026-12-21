import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function buildNetwork() {
  const count = 22
  const points = Array.from({ length: count }, (_, index) => {
    const y = 1 - (index / (count - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const angle = Math.PI * (3 - Math.sqrt(5)) * index
    return new THREE.Vector3(
      Math.cos(angle) * radius * 1.35,
      y * 1.35,
      Math.sin(angle) * radius * 1.35,
    )
  })

  const links: [THREE.Vector3, THREE.Vector3][] = []
  points.forEach((point, index) => {
    points.slice(index + 1).forEach((other) => {
      if (point.distanceTo(other) < 1.2) links.push([point, other])
    })
  })

  return { points, links }
}

function OrbitingSignal({ radius, speed, offset }: { radius: number; speed: number; offset: number }) {
  const dot = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const time = clock.elapsedTime * speed + offset
    if (dot.current) {
      dot.current.position.set(
        Math.cos(time) * radius,
        Math.sin(time) * radius * 0.3,
        Math.sin(time) * radius,
      )
    }
  })

  return (
    <mesh ref={dot}>
      <sphereGeometry args={[0.035, 12, 12]} />
      <meshBasicMaterial color="#b49bff" />
    </mesh>
  )
}

function NetworkCore() {
  const group = useRef<THREE.Group>(null)
  const { points, links } = useMemo(() => buildNetwork(), [])

  useFrame(({ pointer }, delta) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.x * 0.24 + 0.12,
      2.4,
      delta,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.y * 0.16,
      2.4,
      delta,
    )
  })

  return (
    <group ref={group}>
      {links.map(([start, end], index) => (
        <Line
          key={`link-${index}`}
          points={[start, end]}
          color={index % 4 === 0 ? '#70e9ff' : '#9a7aff'}
          transparent
          opacity={index % 4 === 0 ? 0.38 : 0.2}
          lineWidth={1}
        />
      ))}
      {points.map((point, index) => (
        <mesh key={`node-${index}`} position={point}>
          <sphereGeometry args={[index % 5 === 0 ? 0.075 : 0.043, 16, 16]} />
          <meshStandardMaterial
            color={index % 4 === 0 ? '#8cecff' : '#b4a1ff'}
            emissive={index % 4 === 0 ? '#28b9da' : '#7144ff'}
            emissiveIntensity={1.7}
            roughness={0.28}
            metalness={0.35}
          />
        </mesh>
      ))}

      <mesh>
        <icosahedronGeometry args={[0.76, 2]} />
        <meshPhysicalMaterial
          color="#554398"
          emissive="#45288d"
          emissiveIntensity={0.42}
          roughness={0.26}
          metalness={0.55}
          clearcoat={0.8}
          transparent
          opacity={0.66}
          wireframe
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.56, 1]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.09} />
      </mesh>

      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.18}>
        <mesh rotation={[0.6, 0.4, -0.3]}>
          <torusGeometry args={[1.92, 0.008, 8, 160]} />
          <meshBasicMaterial color="#a28cff" transparent opacity={0.35} />
        </mesh>
      </Float>
      <mesh rotation={[1.14, 0.1, 0.48]}>
        <torusGeometry args={[2.12, 0.006, 8, 160]} />
        <meshBasicMaterial color="#70e9ff" transparent opacity={0.3} />
      </mesh>
      <OrbitingSignal radius={1.92} speed={0.42} offset={0} />
      <OrbitingSignal radius={2.12} speed={-0.31} offset={1.8} />
    </group>
  )
}

export default function NeuralScene() {
  return (
    <div className="neural-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.7], fov: 36 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        fallback={<div className="canvas-fallback" />}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[3, 3, 4]} color="#ab8aff" intensity={18} />
        <pointLight position={[-3, -2, 2]} color="#27d5ed" intensity={12} />
        <NetworkCore />
        <Sparkles count={64} scale={5.8} size={1.6} speed={0.18} opacity={0.48} color="#b3a5ff" />
      </Canvas>
    </div>
  )
}
