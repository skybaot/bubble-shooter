'use client';

import { Canvas } from '@react-three/fiber';
import { Float, Text3D, Center, OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';

export function HeroScene() {
  return (
    <div className="h-[400px] w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Float
            speed={4}
            rotationIntensity={1}
            floatIntensity={2}
            floatingRange={[0, 0.5]}
          >
            <Center>
              <Text3D
                font="/fonts/helvetiker_regular.typeface.json"
                size={0.75}
                height={0.2}
                curveSegments={12}
              >
                {`Anime\nFinder`}
                <meshStandardMaterial color="#646cff" />
              </Text3D>
            </Center>
          </Float>
          <OrbitControls enableZoom={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}