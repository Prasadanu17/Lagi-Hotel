import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'

/**
 * A quiet, abstract 3D centerpiece — used on the About page to add a
 * premium, interactive touch without external HDR network dependencies.
 */
export default function AmbientScene() {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <hemisphereLight args={['#FAF7F2', '#5C1025', 1.1]} />
          <directionalLight position={[3, 3, 3]} intensity={1.6} color="#E5D5C3" />
          <pointLight position={[-3, -2, 2]} intensity={1.2} color="#800020" />
          <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
            <mesh>
              <torusKnotGeometry args={[1, 0.32, 200, 32]} />
              <MeshDistortMaterial
                color="#800020"
                distort={0.22}
                speed={1.2}
                roughness={0.25}
                metalness={0.65}
              />
            </mesh>
          </Float>
        </Suspense>
      </Canvas>
    </div>
  )
}
