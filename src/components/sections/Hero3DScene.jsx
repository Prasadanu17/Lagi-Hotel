import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Cloud, Sparkles } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

const RIDGES = [
  { color: '#172d29', y: -1.15, z: -2.4, scale: 1.05, points: [-4.8, -1.3, -3.9, 0.5, -3, -0.2, -2.1, 0.9, -1.15, 0.05, -0.3, 0.7, 0.8, -0.1, 1.55, 0.75, 2.5, -0.1, 3.35, 0.3, 4.8, -1.3] },
  { color: '#28423b', y: -1.4, z: -1.1, scale: 1.12, points: [-5, -1.3, -4.15, 0.05, -3.2, -0.45, -2.35, 0.65, -1.4, -0.15, -0.45, 0.4, 0.45, -0.2, 1.2, 1, 2.2, -0.05, 3.15, 0.45, 4.2, -0.15, 5, -1.3] },
  { color: '#52625c', y: -1.72, z: 0.05, scale: 1.2, points: [-5, -1.3, -4.3, 0.05, -3.55, -0.35, -2.55, 0.42, -1.6, -0.2, -0.7, 0.32, 0.15, -0.25, 1.1, 0.65, 2.15, -0.1, 3.1, 0.38, 4.15, -0.15, 5, -1.3] },
]

function ridgeGeometry(points) {
  const shape = new THREE.Shape()
  shape.moveTo(points[0], points[1])
  for (let index = 2; index < points.length; index += 2) shape.lineTo(points[index], points[index + 1])
  shape.lineTo(points[points.length - 2], -2.2)
  shape.lineTo(points[0], -2.2)
  shape.closePath()
  return new THREE.ShapeGeometry(shape)
}

function Ridge({ ridge, index }) {
  const geometry = useMemo(() => ridgeGeometry(ridge.points), [ridge.points])
  const ref = useRef()

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame(() => {
    if (ref.current) ref.current.position.x = Math.sin(performance.now() * 0.00008 + index) * 0.025
  })

  return (
    <mesh ref={ref} geometry={geometry} position={[0, ridge.y, ridge.z]} scale={[ridge.scale, ridge.scale, 1]}>
      <meshStandardMaterial color={ridge.color} roughness={1} metalness={0} />
    </mesh>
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
      <Cloud position={[-2.5, 0.2, 0]} scale={mobile ? 1.3 : 1.9} opacity={0.18} speed={0.06} segments={mobile ? 12 : 22} color="#dfe5df" />
      <Cloud position={[2.6, 0.8, -1]} scale={mobile ? 1.5 : 2.2} opacity={0.16} speed={0.05} segments={mobile ? 12 : 22} color="#bfcfc9" />
    </group>
  )
}

function CinematicCamera({ sectionRef, mobile }) {
  const { camera } = useThree()
  const basePosition = useRef(new THREE.Vector3())
  const target = useRef(new THREE.Vector2())

  useEffect(() => {
    basePosition.current.copy(camera.position)
    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.inOut' } })
      intro.fromTo(camera.position, { x: -1.7, y: 0.05, z: 3.6 }, { x: -0.7, y: 0.35, z: 5.4, duration: 2.7 })
        .to(camera.position, { x: 0.2, y: 1.45, z: 7.6, duration: 2.5 })
        .to(camera.position, { x: 0, y: 1.1, z: 8.8, duration: 2.2 })
        .to(camera.rotation, { z: 0, duration: 1.2 })

      const scroll = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.4,
        },
      })
      scroll.to(camera.position, { x: 0.15, y: -0.4, z: 5.8, ease: 'none' }, 0)
    }, sectionRef)

    return () => context.revert()
  }, [camera, mobile, sectionRef])

  useEffect(() => {
    const handlePointer = (event) => {
      if (mobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      target.current.x = (event.clientX / window.innerWidth - 0.5) * 0.08
      target.current.y = (event.clientY / window.innerHeight - 0.5) * 0.05
    }
    window.addEventListener('pointermove', handlePointer, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointer)
  }, [mobile])

  useFrame(() => {
    camera.position.x += (target.current.x - camera.position.x * 0.015) * 0.025
    camera.position.y += (1.1 + target.current.y - camera.position.y * 0.015) * 0.025
    camera.lookAt(0, 0.15, 0)
  })

  return null
}

function Scene({ sectionRef, mobile }) {
  return (
    <>
      <color attach="background" args={['#091a1a']} />
      <fog attach="fog" args={['#102524', 5, 15]} />
      <ambientLight intensity={0.7} color="#b9c8bf" />
      <directionalLight position={[-4, 6, 5]} intensity={2.1} color="#f0d7a1" />
      <directionalLight position={[5, 2, -2]} intensity={0.65} color="#77a8a0" />
      <CinematicCamera sectionRef={sectionRef} mobile={mobile} />
      <group position={[0, 0, -0.8]}>
        {RIDGES.map((ridge, index) => <Ridge key={ridge.color} ridge={ridge} index={index} />)}
        <mesh position={[0, -1.9, 1.1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 12, 1, 1]} />
          <meshStandardMaterial color="#172822" roughness={1} />
        </mesh>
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
    <div className="pointer-events-none absolute inset-0 z-[1] opacity-90" aria-hidden="true">
      <Canvas camera={{ position: [-1.7, 0.05, 3.6], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <Suspense fallback={null}>
          <Scene sectionRef={sectionRef} mobile={mobile} />
        </Suspense>
      </Canvas>
    </div>
  )
}
