import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 150
const REPULSION_RADIUS = 2.0
const REPULSION_FORCE = 0.08

function Particles() {
  const mesh = useRef<THREE.Points>(null)
  const mouse = useRef(new THREE.Vector3(999, 999, 0))
  const [initialized, setInitialized] = useState(false)

  const { positions, velocities, originalPositions, sizes } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3)
    const vel = new Float32Array(PARTICLE_COUNT * 3)
    const orig = new Float32Array(PARTICLE_COUNT * 3)
    const sz = new Float32Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 12
      const y = (Math.random() - 0.5) * 8
      const z = (Math.random() - 0.5) * 6
      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z
      orig[i * 3] = x
      orig[i * 3 + 1] = y
      orig[i * 3 + 2] = z
      vel[i * 3] = (Math.random() - 0.5) * 0.002
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.002
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.001
      sz[i] = 0.05 + Math.random() * 0.1 // 0.05 - 0.15
    }
    return { positions: pos, velocities: vel, originalPositions: orig, sizes: sz }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = document.getElementById('hero-canvas')?.getBoundingClientRect()
      if (!rect) return
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      mouse.current.set(x * 6, y * 4, 0)
    }
    window.addEventListener('mousemove', handleMouseMove)
    const t = setTimeout(() => setInitialized(true), 100)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(t)
    }
  }, [])

  useFrame(() => {
    if (!mesh.current || !initialized) return
    const posAttr = mesh.current.geometry.attributes.position as THREE.BufferAttribute
    const posArray = posAttr.array as Float32Array
    const mx = mouse.current.x
    const my = mouse.current.y

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3
      let x = posArray[idx]
      let y = posArray[idx + 1]
      let z = posArray[idx + 2]

      const dx = x - mx
      const dy = y - my
      const dz = z
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
      if (dist < REPULSION_RADIUS && dist > 0.01) {
        const force = (REPULSION_RADIUS - dist) * REPULSION_FORCE
        x += (dx / dist) * force
        y += (dy / dist) * force
        z += (dz / dist) * force
      }

      x += velocities[idx]
      y += velocities[idx + 1]
      z += velocities[idx + 2]

      const ox = originalPositions[idx]
      const oy = originalPositions[idx + 1]
      const oz = originalPositions[idx + 2]
      x += (ox - x) * 0.005
      y += (oy - y) * 0.005
      z += (oz - z) * 0.005

      posArray[idx] = x
      posArray[idx + 1] = y
      posArray[idx + 2] = z
    }
    posAttr.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#FFB800"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

export default function ParticleField() {
  return (
    <div id="hero-canvas" className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <Particles />
      </Canvas>
    </div>
  )
}
