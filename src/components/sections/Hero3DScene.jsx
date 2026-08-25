import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

function getRefPosition(ref) {
  return ref.current?.position
}

const RIDGES = [
  { color: '#536d68', y: -1.6, z: -4.5, height: 1.2, opacity: 0.72, seed: 2 },
  { color: '#304d47', y: -1.75, z: -2.5, height: 1.65, opacity: 0.9, seed: 4 },
  { color: '#18332f', y: -1.9, z: -0.6, height: 2.15, opacity: 1, seed: 7 },
]

function terrainGeometry({ width, depth, height, seed, segments }) {
  const geometry = new THREE.PlaneGeometry(width, depth, segments, segments)
  const positions = geometry.attributes.position
  const vertex = new THREE.Vector3()

  for (let index = 0; index < positions.count; index += 1) {
    vertex.fromBufferAttribute(positions, index)
    const ridge = Math.sin(vertex.x * 0.7 + seed) * 0.32 + Math.sin(vertex.x * 1.5 + seed * 2) * 0.14
    const valley = Math.cos(vertex.x * 0.32 + seed) * 0.22
    const erosion = Math.sin(vertex.y * 1.8 + vertex.x * 0.45) * 0.05
    positions.setZ(index, (ridge + valley + erosion + 0.42) * height)
  }

  positions.needsUpdate = true
  geometry.computeVertexNormals()
  return geometry
}

function MountainLayer({ ridge, mobile }) {
  const geometry = useMemo(() => terrainGeometry({
    width: 12,
    depth: 4,
    height: ridge.height,
    seed: ridge.seed,
    segments: mobile ? 18 : 34,
  }), [mobile, ridge])

  useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <mesh geometry={geometry} position={[0, ridge.y, ridge.z]} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial color={ridge.color} roughness={1} transparent={ridge.opacity < 1} opacity={ridge.opacity} />
    </mesh>
  )
}

function ForegroundTerrain({ mobile }) {
  const geometry = useMemo(() => terrainGeometry({
    width: 15,
    depth: 13,
    height: 0.48,
    seed: 5,
    segments: mobile ? 18 : 30,
  }), [mobile])

  useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <mesh geometry={geometry} position={[0, -2.15, 1.8]} rotation={[-Math.PI / 2.1, 0, 0]}>
      <meshStandardMaterial color="#142822" roughness={1} />
    </mesh>
  )
}

function MountainRoad() {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.6, -1.98, 2.7),
      new THREE.Vector3(-1.1, -1.92, 2),
      new THREE.Vector3(0.25, -1.85, 1.25),
      new THREE.Vector3(1.25, -1.72, 0.3),
      new THREE.Vector3(0.8, -1.58, -0.25),
    ])
    return new THREE.TubeGeometry(curve, 36, 0.07, 5, false)
  }, [])

  useEffect(() => () => geometry.dispose(), [geometry])

  return <mesh geometry={geometry}><meshStandardMaterial color="#817763" roughness={1} /></mesh>
}

function MonasterySilhouette() {
  return (
    <group position={[1.45, -0.48, -1.25]} scale={0.55}>
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[1.2, 0.65, 0.38]} />
        <meshStandardMaterial color="#14231f" roughness={1} />
      </mesh>
      <mesh position={[0, 0.82, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.68, 0.68, 0.4]} />
        <meshStandardMaterial color="#14231f" roughness={1} />
      </mesh>
      <mesh position={[0, 1.17, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 6]} />
        <meshStandardMaterial color="#c9a24d" roughness={0.8} />
      </mesh>
    </group>
  )
}

function PrayerFlags() {
  const group = useRef()
  const colors = ['#b14f3d', '#d3b05d', '#5f8b83', '#d8d1ba', '#a56a48']

  useFrame((state) => {
    if (group.current) group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.65) * 0.025
  })

  return (
    <group ref={group} position={[-2.05, 0.25, 1.3]} rotation={[0, 0, -0.1]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.018, 0.025, 2.8, 8]} />
        <meshStandardMaterial color="#342f29" roughness={0.9} />
      </mesh>
      {colors.map((color, index) => (
        <mesh key={color} position={[0.1 + index * 0.29, 0.88 - index * 0.12, 0]} rotation={[0, 0, -0.08]}>
          <planeGeometry args={[0.34, 0.25]} />
          <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function Mist({ mobile }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.35
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.04
    }
  })

  return (
    <group ref={ref} position={[0, 0.4, 0.8]}>
      <mesh position={[-2.5, 0.2, 0]} scale={mobile ? [1.3, 0.42, 0.7] : [1.9, 0.55, 0.9]}>
        <sphereGeometry args={[1, mobile ? 12 : 18, mobile ? 8 : 12]} />
        <meshBasicMaterial color="#dfe5df" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <mesh position={[2.6, 0.8, -1]} scale={mobile ? [1.5, 0.46, 0.75] : [2.2, 0.62, 1]}>
        <sphereGeometry args={[1, mobile ? 12 : 18, mobile ? 8 : 12]} />
        <meshBasicMaterial color="#bfcfc9" transparent opacity={0.16} depthWrite={false} />
      </mesh>
    </group>
  )
}

function CinematicCamera({ sectionRef, mobile, environmentRef }) {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector2())
  const introComplete = useRef(false)
  const reducedMotion = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  useEffect(() => {
    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(camera.position, { x: 0, y: 1, z: 8.4 })
        introComplete.current = true
        return
      }

      const intro = gsap.timeline({ defaults: { ease: 'power3.inOut' } })
      intro.fromTo(camera.position, { x: -1.15, y: -0.2, z: 4.2 }, { x: -0.65, y: 0.1, z: 5.45, duration: 2.2 })
        .to(camera.position, { x: 0.2, y: 1.05, z: 7.1, duration: 2.1 })
        .to(camera.position, { x: 0, y: 0.85, z: 8.4, duration: 2.4 })
        .eventCallback('onComplete', () => { introComplete.current = true })

      const scroll = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.4,
        },
      })
      scroll.to(camera.position, { x: 0.15, y: -0.6, z: 5.7, ease: 'none' }, 0)
      const environmentPosition = getRefPosition(environmentRef)
      if (environmentPosition) scroll.to(environmentPosition, { z: 0.55, ease: 'none' }, 0)
    }, sectionRef)

    return () => context.revert()
  }, [camera, mobile, reducedMotion, sectionRef, environmentRef])

  useEffect(() => {
    const handlePointer = (event) => {
      if (mobile || reducedMotion || 'ontouchstart' in window) return
      target.current.x = (event.clientX / window.innerWidth - 0.5) * 0.08
      target.current.y = (event.clientY / window.innerHeight - 0.5) * 0.05
    }
    window.addEventListener('pointermove', handlePointer, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointer)
  }, [mobile, reducedMotion])

  useFrame(() => {
    if (environmentRef.current && introComplete.current) {
      environmentRef.current.rotation.y += (target.current.x - environmentRef.current.rotation.y) * 0.018
      environmentRef.current.rotation.x += (target.current.y - environmentRef.current.rotation.x) * 0.018
    }
  })

  return null
}

function Scene({ sectionRef, mobile }) {
  const environmentRef = useRef()

  return (
    <>
      <color attach="background" args={['#091a1a']} />
      <fog attach="fog" args={['#102524', 5, 15]} />
      <ambientLight intensity={0.7} color="#b9c8bf" />
      <directionalLight position={[-4, 6, 5]} intensity={2.1} color="#f0d7a1" />
      <directionalLight position={[5, 2, -2]} intensity={0.65} color="#77a8a0" />
      <CinematicCamera sectionRef={sectionRef} mobile={mobile} environmentRef={environmentRef} />
      <group ref={environmentRef} position={[0, 0, -0.8]}>
        {RIDGES.map((ridge) => <MountainLayer key={ridge.color} ridge={ridge} mobile={mobile} />)}
        <ForegroundTerrain mobile={mobile} />
        <MountainRoad />
        <MonasterySilhouette />
        <PrayerFlags />
      </group>
      <Mist mobile={mobile} />
      <Sparkles count={mobile ? 18 : 34} scale={[10, 3, 5]} size={1.1} speed={0.12} opacity={0.22} color="#d8e4d6" />
    </>
  )
}

export default function Hero3DScene({ sectionRef }) {
  const mobile = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches, [])

  return (
    <div className="pointer-events-none absolute inset-0 z-1 opacity-90" aria-hidden="true">
      <Canvas camera={{ position: [-1.7, 0.05, 3.6], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <Suspense fallback={null}>
          <Scene sectionRef={sectionRef} mobile={mobile} />
        </Suspense>
      </Canvas>
    </div>
  )
}
