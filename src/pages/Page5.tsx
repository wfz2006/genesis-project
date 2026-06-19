import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import { Float, MeshTransmissionMaterial, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// 3D Water Plane that ripples
function WaterPlane({ ripples }: { ripples: { x: number, y: number, time: number }[] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const positions = meshRef.current.geometry.attributes.position;
      const t = state.clock.elapsedTime;
      
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        
        let z = Math.sin(x * 2 + t) * 0.05 + Math.cos(y * 2 + t * 0.8) * 0.05;
        
        // Add ripple effects
        ripples.forEach(ripple => {
          const dx = x - ripple.x;
          const dy = y - ripple.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const age = t - ripple.time;
          
          if (age < 5 && age > 0) {
            const strength = Math.max(0, 1 - age / 5) * 0.15;
            const wave = Math.sin(dist * 3 - age * 8) * strength * Math.max(0, 1 - dist / 10);
            z += wave;
          }
        });
        
        positions.setZ(i, z);
      }
      positions.needsUpdate = true;
      meshRef.current.geometry.computeVertexNormals();
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -2, -5]}>
      <planeGeometry args={[30, 30, 128, 128]} />
      <meshPhysicalMaterial 
        color="#8da399" 
        metalness={0.9} 
        roughness={0.1} 
        clearcoat={1} 
        clearcoatRoughness={0.1}
        envMapIntensity={2}
      />
    </mesh>
  );
}

// Glowing Glass Crystal / Lotus
function CrystalLotus() {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.y = t * 0.2;
      ref.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={ref} position={[0, 1, -2]}>
        <octahedronGeometry args={[1.5, 0]} />
        <MeshTransmissionMaterial 
          backside 
          thickness={0.5} 
          roughness={0.05} 
          transmission={1} 
          ior={1.5} 
          chromaticAberration={0.05} 
          color="#f4f1eb"
        />
      </mesh>
      {/* Inner glowing core */}
      <mesh position={[0, 1, -2]}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </Float>
  );
}

export function Scene() {
  const [ripples, setRipples] = useState<{ x: number, y: number, time: number }[]>([]);
  const { clock } = useThree();

  useEffect(() => {
    const handleAddRipple = (e: any) => {
      // Map screen click to 3D world space roughly
      const x = (e.detail.x / window.innerWidth) * 20 - 10;
      const y = -(e.detail.y / window.innerHeight) * 20 + 10;
      setRipples(prev => [...prev.slice(-4), { x, y: y + 5, time: clock.elapsedTime }]);
    };
    window.addEventListener('zen-ripple', handleAddRipple);
    return () => window.removeEventListener('zen-ripple', handleAddRipple);
  }, [clock]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={2} color="#ffffff" castShadow />
      <Environment preset="studio" />
      
      <CrystalLotus />
      <WaterPlane ripples={ripples} />
    </>
  );
}

export default function Page5() {
  const [isBreathing, setIsBreathing] = useState(false);

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    window.dispatchEvent(new CustomEvent('zen-ripple', { detail: { x: e.clientX, y: e.clientY } }));
  }, []);

  return (
    <div 
      className="relative w-screen min-h-screen bg-transparent text-[#2c3e2e] font-serif overflow-hidden pointer-events-auto cursor-crosshair"
      onMouseDown={() => setIsBreathing(true)}
      onMouseUp={() => setIsBreathing(false)}
      onMouseLeave={() => setIsBreathing(false)}
      onClick={handleClick}
    >
      {/* Dynamic Breathing Aura */}
      <motion.div 
        animate={{ 
          scale: isBreathing ? 2.5 : 1,
          opacity: isBreathing ? 0.3 : 0,
        }}
        transition={{ duration: isBreathing ? 4 : 2, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vmin] h-[50vmin] rounded-full bg-gradient-to-radial from-[#ffffff] to-transparent pointer-events-none blur-3xl"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center p-8 pointer-events-none z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-[8rem] md:text-[12rem] font-light text-[#ffffff] opacity-90 mix-blend-overlay" style={{ textShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
            静
          </h1>
          <h2 className="mt-8 text-xl tracking-[1em] uppercase text-[#ffffff] font-light mix-blend-overlay">
            Organic Zen
          </h2>
          
          <div className="mt-24 max-w-sm mx-auto relative flex flex-col items-center">
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#ffffff] to-transparent mb-8"></div>
            <p className="text-lg text-[#ffffff] leading-loose text-center font-light italic mix-blend-overlay">
              "Empty your mind, be formless. Shapeless, like water."
            </p>
          </div>
          
          <motion.p 
            animate={{ opacity: isBreathing ? 0 : [0.3, 0.7, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="mt-32 text-xs text-[#ffffff] tracking-[0.3em] uppercase mix-blend-overlay"
          >
            Hold to breathe • Click to ripple
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
