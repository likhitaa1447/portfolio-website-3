import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Theme } from '../theme/ThemeContext'
import NeuralFallback from './NeuralFallback'

const palettes = {
  dark: {
    violet: '#a994e6',
    violetEmissive: '#7144ff',
    cyan: '#70e9ff',
    cyanEmissive: '#28b9da',
    core: '#554398',
    coreEmissive: '#45288d',
    ambient: '#ab8aff',
    signal: '#b49bff',
  },
  light: {
    violet: '#7c3aed',
    violetEmissive: '#6d28d9',
    cyan: '#0891b2',
    cyanEmissive: '#0e7490',
    core: '#c4b5fd',
    coreEmissive: '#8b5cf6',
    ambient: '#8b5cf6',
    signal: '#7c3aed',
  },
} satisfies Record<Theme, Record<string, string>>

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

function OrbitingSignal({
  radius,
  speed,
  offset,
  color,
}: {
  radius: number
  speed: number
  offset: number
  color: string
}) {
  const dot = useRef<THREE.Mesh>(null)
  const elapsed = useRef(0)

  useFrame((_, delta) => {
    elapsed.current += delta
    const time = elapsed.current * speed + offset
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
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

function NetworkNode({
  point,
  index,
  palette,
}: {
  point: THREE.Vector3
  index: number
  palette: (typeof palettes)[Theme]
}) {
  const node = useRef<THREE.Mesh>(null)
  const elapsed = useRef(0)

  useFrame((_, delta) => {
    elapsed.current += delta
    if (node.current) {
      const pulse = 1 + Math.sin(elapsed.current * 1.35 + index * 0.72) * 0.1
      node.current.scale.setScalar(pulse)
    }
  })

  const accent = index % 4 === 0
  return (
    <mesh ref={node} position={point}>
      <sphereGeometry args={[index % 5 === 0 ? 0.075 : 0.043, 16, 16]} />
      <meshStandardMaterial
        color={accent ? palette.cyan : palette.violet}
        emissive={accent ? palette.cyanEmissive : palette.violetEmissive}
        emissiveIntensity={accent ? 1.5 : 1.3}
        roughness={0.28}
        metalness={0.35}
      />
    </mesh>
  )
}

function NetworkCore({ theme }: { theme: Theme }) {
  const group = useRef<THREE.Group>(null)
  const elapsed = useRef(0)
  const palette = palettes[theme]
  const { points, links } = useMemo(() => buildNetwork(), [])

  useFrame(({ pointer }, delta) => {
    if (!group.current) return
    elapsed.current += delta
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.x * 0.2 + 0.1 + Math.sin(elapsed.current * 0.12) * 0.08,
      1.8,
      delta,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.y * 0.15 + Math.sin(elapsed.current * 0.09) * 0.045,
      1.8,
      delta,
    )
  })

  return (
    <group ref={group}>
      {links.map(([start, end], index) => (
        <Line
          key={`link-${index}`}
          points={[start, end]}
          color={index % 4 === 0 ? palette.cyan : palette.violet}
          transparent
          opacity={index % 4 === 0 ? 0.48 : 0.32}
          lineWidth={1}
        />
      ))}
      {points.map((point, index) => (
        <NetworkNode key={`node-${index}`} point={point} index={index} palette={palette} />
      ))}

      <mesh>
        <icosahedronGeometry args={[0.76, 2]} />
        <meshPhysicalMaterial
          color={palette.core}
          emissive={palette.coreEmissive}
          emissiveIntensity={theme === 'dark' ? 0.42 : 0.12}
          roughness={0.26}
          metalness={0.55}
          clearcoat={0.8}
          transparent
          opacity={theme === 'dark' ? 0.66 : 0.3}
          wireframe
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.56, 1]} />
        <meshBasicMaterial color={palette.violet} transparent opacity={theme === 'dark' ? 0.09 : 0.06} />
      </mesh>

      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.18}>
        <mesh rotation={[0.6, 0.4, -0.3]}>
          <torusGeometry args={[1.92, 0.008, 8, 160]} />
          <meshBasicMaterial color={palette.violet} transparent opacity={0.38} />
        </mesh>
      </Float>
      <mesh rotation={[1.14, 0.1, 0.48]}>
        <torusGeometry args={[2.12, 0.006, 8, 160]} />
        <meshBasicMaterial color={palette.cyan} transparent opacity={0.34} />
      </mesh>
      <OrbitingSignal radius={1.92} speed={0.42} offset={0} color={palette.violet} />
      <OrbitingSignal radius={2.12} speed={-0.31} offset={1.8} color={palette.cyan} />
    </group>
  )
}

export default function NeuralScene({ theme, active }: { theme: Theme; active: boolean }) {
  const palette = palettes[theme]

  return (
    <div className="neural-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.7], fov: 36 }}
        dpr={[1, 1.5]}
        frameloop={active ? 'always' : 'never'}
        gl={{ alpha: true, antialias: true }}
        fallback={<NeuralFallback />}
      >
        <ambientLight intensity={theme === 'dark' ? 0.55 : 1.1} />
        <pointLight position={[3, 3, 4]} color={palette.ambient} intensity={theme === 'dark' ? 18 : 8} />
        <pointLight position={[-3, -2, 2]} color={palette.cyan} intensity={theme === 'dark' ? 12 : 7} />
        <NetworkCore theme={theme} />
        <Sparkles
          count={64}
          scale={5.8}
          size={1.6}
          speed={0.18}
          opacity={theme === 'dark' ? 0.48 : 0.34}
          color={palette.violet}
        />
      </Canvas>
    </div>
  )
}
