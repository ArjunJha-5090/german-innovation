import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Waving German flag mesh
function GermanFlag() {
  const meshRef = useRef()
  const width = 3.2
  const height = 2
  const widthSeg = 40
  const heightSeg = 24

  // Build geometry
  const { geometry, positions } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, height, widthSeg, heightSeg)
    const pos = geo.attributes.position.array.slice()
    return { geometry: geo, positions: pos }
  }, [])

  // Assign UV-based colors (black / red / gold stripes)
  const colorAttr = useMemo(() => {
    const colors = new Float32Array(geometry.attributes.position.count * 3)
    const uvs = geometry.attributes.uv.array
    for (let i = 0; i < geometry.attributes.position.count; i++) {
      const v = uvs[i * 2 + 1] // 0..1 bottom to top
      // top third: black, middle: red, bottom: gold
      if (v > 0.666) {
        colors[i * 3] = 0.06; colors[i * 3 + 1] = 0.06; colors[i * 3 + 2] = 0.06
      } else if (v > 0.333) {
        colors[i * 3] = 0.87; colors[i * 3 + 1] = 0.0; colors[i * 3 + 2] = 0.0
      } else {
        colors[i * 3] = 1.0; colors[i * 3 + 1] = 0.81; colors[i * 3 + 2] = 0.0
      }
    }
    return new THREE.BufferAttribute(colors, 3)
  }, [geometry])

  geometry.setAttribute('color', colorAttr)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const pos = meshRef.current.geometry.attributes.position
    const original = positions

    for (let i = 0; i < pos.count; i++) {
      const x = original[i * 3]
      const y = original[i * 3 + 1]
      // wave along x-axis, amplitude grows from left (pole) to right
      const waveFactor = (x + width / 2) / width
      const wave = Math.sin(x * 1.8 + t * 2.2) * 0.18 * waveFactor
             + Math.sin(x * 3.0 + t * 1.4) * 0.07 * waveFactor
             + Math.sin(y * 2.0 + t * 1.8) * 0.04 * waveFactor
      pos.setZ(i, wave)
    }
    pos.needsUpdate = true
    meshRef.current.geometry.computeVertexNormals()

    // gentle sway
    meshRef.current.rotation.y = Math.sin(t * 0.3) * 0.08
  })

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0.5, 0, 0]}>
      <meshStandardMaterial
        vertexColors
        side={THREE.DoubleSide}
        metalness={0.05}
        roughness={0.6}
      />
    </mesh>
  )
}

// Animated star particles (Atmosphere)
function Stars() {
  const count = 1200 // Increased count for denser atmosphere
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 40
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20 - 6
    }
    return arr
  }, [])

  const ref = useRef()
  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.getElapsedTime() * 0.02
    ref.current.rotation.x = clock.getElapsedTime() * 0.005
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      {/* Slightly larger, more opaque golden particles */}
      <pointsMaterial size={0.06} color="#ffce00" opacity={0.8} transparent sizeAttenuation />
    </points>
  )
}

// Flagpole
function Flagpole() {
  return (
    <mesh position={[-1.6, 0, 0]}>
      <cylinderGeometry args={[0.035, 0.035, 4.5, 12]} />
      <meshStandardMaterial color="#c0a020" metalness={0.8} roughness={0.3} />
    </mesh>
  )
}

export default function GermanFlagScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#fff8e7" />
      <directionalLight position={[-4, 2, 2]} intensity={0.5} color="#ffce00" />
      <pointLight position={[0, 0, 3]} intensity={0.4} color="#dd0000" />

      <GermanFlag />
      <Flagpole />
      <Stars />
    </Canvas>
  )
}
