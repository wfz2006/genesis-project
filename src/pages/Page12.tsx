import { useRef, useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { SoftShadows, Text, SpotLight, PerspectiveCamera, Environment, Lightformer, Float, MeshTransmissionMaterial } from '@react-three/drei';
import { EffectComposer, Bloom, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import { motion } from 'framer-motion';

// The Ascension Monoliths
const monoliths = [
  { color: '#05d9e8', text: '01. PORTAL', pos: [-12, 4, -10], rot: [0, Math.PI / 6, 0], delay: 0 },
  { color: '#f472b6', text: '02. LIQUID', pos: [-6, 6, -15], rot: [0, Math.PI / 12, 0], delay: 0.2 },
  { color: '#ffffff', text: '03. COSMOS', pos: [0, 8, -20], rot: [0, 0, 0], delay: 0.4 },
  { color: '#ff2a6d', text: '04. BRUTAL', pos: [6, 6, -15], rot: [0, -Math.PI / 12, 0], delay: 0.6 },
  { color: '#d97706', text: '05. ZEN', pos: [12, 4, -10], rot: [0, -Math.PI / 6, 0], delay: 0.8 },
];

function Monolith({ color, text, position, rotation, delay }: any) {
  const groupRef = useRef<THREE.Group>(null);
  
  useEffect(() => {
    if (groupRef.current) {
      // Floating up animation
      gsap.fromTo(groupRef.current.position, 
        { y: -20 },
        { y: position[1], duration: 4, ease: "power3.out", delay: delay + 1 }
      );
    }
  }, [position, delay]);

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
        {/* Core Glow */}
        <mesh position={[0, 0, -0.5]}>
          <boxGeometry args={[1.8, 8.8, 0.5]} />
          <meshBasicMaterial color={color} transparent opacity={0.5} />
        </mesh>
        
        {/* Glass Shell */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2, 9, 1]} />
          <MeshTransmissionMaterial 
            backside 
            thickness={2} 
            roughness={0.1} 
            transmission={1} 
            ior={1.2} 
            chromaticAberration={0.1} 
            color="#ffffff"
          />
        </mesh>

        <Text position={[0, 0, 0.6]} fontSize={0.3} color="#ffffff" anchorX="center">
          {text}
        </Text>

        {/* Volumetric Beam */}
        <SpotLight
          position={[0, -5, 0]}
          angle={0.2}
          penumbra={1}
          intensity={5}
          color={color}
          castShadow
          distance={50}
        />
      </Float>
    </group>
  );
}

// Ascension Lake
function AscensionLake() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#050505" metalness={0.8} roughness={0.1} />
    </mesh>
  );
}

// Cinematic Camera
function CameraSequence() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const targetPos = useMemo(() => new THREE.Vector3(0, 5, 25), []);
  const currentPos = useMemo(() => new THREE.Vector3(0, 1, 10), []);
  
  useFrame((state, delta) => {
    if (cameraRef.current) {
      currentPos.lerp(targetPos, delta * 0.2);
      cameraRef.current.position.copy(currentPos);
      
      const targetRotX = -0.1;
      cameraRef.current.rotation.x = THREE.MathUtils.lerp(cameraRef.current.rotation.x, targetRotX, delta * 0.2);
    }
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault fov={45} position={[0, 1, 10]} />;
}

export function Scene() {
  return (
    <>
      <CameraSequence />
      <color attach="background" args={['#020202']} />
      <fog attach="fog" args={['#020202', 10, 50]} />
      
      <ambientLight intensity={0.1} />
      
      {/* Synthetic Offline Environment for Glass Reflections */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 2, 0, 0]}>
          <Lightformer intensity={4} form="ring" color="white" rotation={[Math.PI / 2, 0, 0]} position={[0, 5, -9]} scale={[10, 10, 1]} />
          <Lightformer intensity={2} form="rect" color="cyan" rotation={[0, Math.PI / 2, 0]} position={[-10, 5, 0]} scale={[20, 10, 1]} />
          <Lightformer intensity={2} form="rect" color="magenta" rotation={[0, -Math.PI / 2, 0]} position={[10, 5, 0]} scale={[20, 10, 1]} />
        </group>
      </Environment>

      <AscensionLake />

      {monoliths.map((m, i) => (
        <Monolith key={i} color={m.color} text={m.text} position={m.pos} rotation={m.rot} delay={m.delay} />
      ))}

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={2.5} />
        <Noise opacity={0.04} />
      </EffectComposer>

    </>
  );
}

export default function Page12() {
  return (
    <div className="relative w-screen h-screen bg-transparent overflow-hidden text-white font-sans pointer-events-none">
      
      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-between p-12">
        <header className="w-full flex justify-between items-start opacity-50">
          <div className="text-xs tracking-[0.5em] uppercase">
            Genesis System
          </div>
          <div className="text-xs tracking-[0.5em] uppercase">
            End of Line
          </div>
        </header>

        <footer className="w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, delay: 6 }}
          >
            <h1 className="text-4xl md:text-6xl font-light tracking-[0.5em] uppercase">
              Ascension
            </h1>
            <p className="mt-6 text-sm tracking-widest text-white/50">
              The journey is the destination.
            </p>
          </motion.div>
        </footer>
      </div>
    </div>
  );
}
