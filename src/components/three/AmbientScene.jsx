import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, Environment, MeshDistortMaterial } from '@react-three/drei'

/**
 * A quiet, abstract 3D centerpiece — used on the About page to add a
 * premium, interactive touch without competing with the photography.
 */
export default function AmbientScene() {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 3, 3]} intensity={1.2} color="#e4c98a" />
          <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
            <mesh>
              <torusKnotGeometry args={[1, 0.32, 200, 32]} />
              <MeshDistortMaterial
                color="#c9a24d"
                distort={0.25}
                speed={1.2}
                roughness={0.2}
                metalness={0.7}
              />
            </mesh>
          </Float>
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  )
}
