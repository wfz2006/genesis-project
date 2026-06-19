import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Environment, ContactShadows, Float, PerspectiveCamera, GradientTexture } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useSpring, animated } from '@react-spring/web';
import * as THREE from 'three';

// 1. R3F Liquid Blob Background
function LiquidBlob() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [blobState, setBlobState] = useState(0);
  
  useEffect(() => {
    const handleMorph = (e: any) => setBlobState(e.detail);
    window.addEventListener('liquid-morph', handleMorph);
    return () => window.removeEventListener('liquid-morph', handleMorph);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.5;
      meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.3) * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={[0, 0, -2]} scale={3.5}>
        <sphereGeometry args={[1, 128, 128]} />
        <MeshDistortMaterial
          color={blobState === 1 ? "#3b82f6" : blobState === 2 ? "#e0e7ff" : "#a78bfa"}
          roughness={blobState === 1 ? 0.4 : blobState === 2 ? 0 : 0.1}
          metalness={blobState === 1 ? 0.2 : blobState === 2 ? 1 : 0.8}
          distort={blobState === 1 ? 0.8 : blobState === 2 ? 0.1 : 0.4}
          speed={blobState === 1 ? 6 : blobState === 2 ? 1 : 2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2}
        />
      </mesh>
    </Float>
  );
}

// 2. Morphing SVG Blob
const SvgBlob = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute top-1/4 left-1/4 w-[500px] h-[500px] opacity-30 mix-blend-screen blur-3xl pointer-events-none">
    <path fill="#f472b6" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.4,-46.1C91,-33.1,97.3,-16.5,95.5,-1C93.7,14.4,83.9,28.8,73.5,41.4C63.1,54.1,52,65,39.1,72.4C26.2,79.8,11.6,83.7,-2.9,88.7C-17.4,93.6,-32.8,99.6,-45.5,94.2C-58.1,88.8,-68,72,-76.6,56.1C-85.3,40.1,-92.7,25,-94.1,9.5C-95.6,-6,-91.1,-21.9,-83.1,-35.5C-75,-49,-63.5,-60.2,-50.3,-68.2C-37,-76.2,-22.1,-80.9,-6.8,-79.1C8.5,-77.3,23,-69,30.5,-63.5Z" transform="translate(100 100)" />
  </svg>
);

export function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
      
      {/* 3D Gradient Background replacing the DOM one */}
      <mesh position={[0, 0, -10]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial depthWrite={false}>
          <GradientTexture stops={[0, 0.5, 1]} colors={['#312e81', '#0f172a', '#000000']} />
        </meshBasicMaterial>
      </mesh>

      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#f472b6" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#60a5fa" />
      <Environment preset="city" />
      <LiquidBlob />
      <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2} far={4} />
    </>
  );
}

export default function Page2() {
  // 3. React Spring for Floating UI
  const [springProps, setSpring] = useSpring(() => ({
    xyz: [0, 0, 0],
    config: { mass: 10, tension: 500, friction: 140 }
  }));

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    setSpring({ xyz: [x * 50, y * 50, 0] });
  };

  return (
    // 4. Framer Motion Page Transition
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="relative w-screen min-h-screen bg-transparent overflow-hidden font-playfair text-white pointer-events-none"
      onMouseMove={handleMouseMove}
    >
      {/* Soft Mesh Gradients background layer moved to 3D Scene */}
      <SvgBlob />

      {/* 3D Canvas Context Removed */}

      <div className="relative z-20 container mx-auto px-6 pt-32 h-screen flex flex-col justify-center items-center pointer-events-none">
        
        {/* 6. React Spring Animated Title */}
        <animated.div
          style={{
            transform: springProps.xyz.to((x, y, z) => `translate3d(${x}px, ${y}px, ${z}px)`)
          }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-[8rem] font-serif font-light tracking-[0.2em] text-white/90">
            Liquid Dreams
          </h1>
          <p className="mt-8 text-xl text-indigo-100/60 font-light tracking-widest uppercase max-w-2xl mx-auto">
            A fluid exploration of depth, refraction, and serene movement.
          </p>
        </animated.div>

        {/* 7. Frosted Glass CSS UI Elements */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-6xl pointer-events-auto">
          {[
            { title: "Refraction", desc: "Light bending through ethereal mediums.", state: 0 },
            { title: "Viscosity", desc: "The turbulence of digital space.", state: 1 },
            { title: "Surface Tension", desc: "Where the digital meets the physical.", state: 2 }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.5)" }}
              onClick={() => window.dispatchEvent(new CustomEvent('liquid-morph', { detail: item.state }))}
              className="p-10 rounded-2xl border border-white/10 backdrop-blur-md bg-white/5 cursor-pointer transition-all duration-500 flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-full border border-white/20 mb-6 flex items-center justify-center opacity-50">
                <span className="text-xs font-mono">{`0${i + 1}`}</span>
              </div>
              <h3 className="text-xl font-serif tracking-widest uppercase mb-4">{item.title}</h3>
              <p className="text-indigo-100/50 font-light text-sm leading-loose tracking-wide">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
