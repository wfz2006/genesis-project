import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cloud, Clouds, Float, MeshReflectorMaterial, Sparkles, Center, Text3D, Environment, PerspectiveCamera, DragControls } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// 2. Floating islands / spheres & 8. Morphed mirror reflections
function FloatingIslands() {
  return (
    <group position={[0, -2, 0]}>
      {/* Central Floating Mirror */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={2}>
        <DragControls>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[4, 3, 0.5, 32]} />
            <MeshReflectorMaterial
              blur={[300, 100]}
              resolution={1024}
              mixBlur={1}
              mixStrength={80}
              roughness={0.1}
              depthScale={1.2}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#2a2a3a"
              metalness={0.5}
              mirror={1}
            />
          </mesh>
        </DragControls>
      </Float>

      {/* Orbiting Orbs */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
        <DragControls>
          <mesh position={[5, 2, -3]}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshPhysicalMaterial color="#ffb6c1" transmission={1} roughness={0} thickness={2} envMapIntensity={2} />
          </mesh>
        </DragControls>
      </Float>
      
      <Float speed={1.2} rotationIntensity={2} floatIntensity={1}>
        <DragControls>
          <mesh position={[-4, 3, 2]}>
            <icosahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial color="#87ceeb" roughness={0.2} metalness={0.8} />
          </mesh>
        </DragControls>
      </Float>
    </group>
  );
}

export function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 5, 12]} fov={60} onUpdate={(c) => c.lookAt(0, 0, 0)} />
      <color attach="background" args={['#c2d1e6']} />
      <ambientLight intensity={0.5} color="#ffd1dc" />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffebcd" />
      <directionalLight position={[-10, 10, -5]} intensity={0.8} color="#add8e6" />
      <Environment preset="city" />

      <FloatingIslands />

      {/* 1. Volumetric 3D clouds */}
      <Clouds material={THREE.MeshBasicMaterial}>
        <Cloud segments={20} bounds={[10, 2, 2]} volume={10} color="#ffb6c1" position={[0, -5, -5]} opacity={0.5} />
        <Cloud segments={20} bounds={[10, 2, 2]} volume={10} color="#add8e6" position={[5, -3, -8]} opacity={0.5} />
        <Cloud segments={20} bounds={[10, 2, 2]} volume={10} color="#e6e6fa" position={[-5, -4, -6]} opacity={0.5} />
      </Clouds>

      {/* 9. Floating dust particles */}
      <Sparkles count={300} scale={20} size={5} speed={0.1} color="#ffffff" opacity={0.5} />

      <EffectComposer>
        <DepthOfField focusDistance={0} focalLength={0.05} bokehScale={3} height={480} />
        <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} intensity={1.5} />
      </EffectComposer>
    </>
  );
}

export default function Page9() {
  return (
    <div className="relative w-screen h-screen bg-transparent overflow-hidden text-[#2a2a3a] font-serif pointer-events-none">
      {/* 3. Ethereal bloom & Soft pastel lighting */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#e6c2d1]/30 via-transparent to-[#c2d1e6]/50 z-0"></div>

      {/* 3D Canvas Context Removed */}

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-center"
        >
          {/* 4. Custom text style */}
          <h1 className="text-7xl md:text-[9rem] font-light italic tracking-widest text-[#2a2a3a]/80 drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] mix-blend-overlay">
            Surreal
          </h1>
          <p className="mt-8 text-2xl tracking-[0.5em] uppercase text-white/90 drop-shadow-md">
            Defy Gravity
          </p>
        </motion.div>
      </div>
    </div>
  );
}
