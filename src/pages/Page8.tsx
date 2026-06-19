import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Icosahedron, Torus, Sphere } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, ChromaticAberration, DepthOfField } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// The 3D Quantum Core
function Core() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  
  const [hovered, setHovered] = useState(false);

  // Particles
  const particles = useMemo(() => {
    const temp = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 3 + Math.random() * 2;
      temp[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      temp[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      temp[i * 3 + 2] = r * Math.cos(phi);
    }
    return temp;
  }, []);

  const rotRef = useRef({ coreY: 0, coreX: 0, r1x: 0, r1y: 0, r2x: 0, r2z: 0, r3y: 0, r3z: 0, pY: 0, t: 0 });

  useFrame((state, delta) => {
    const speed = hovered ? 3 : 1;
    const r = rotRef.current;
    
    // Integrate delta time instead of multiplying absolute time
    r.coreY += delta * 0.5 * speed;
    r.coreX += delta * 0.2 * speed;
    r.r1x += delta * 0.3 * speed;
    r.r1y += delta * 0.4 * speed;
    r.r2x += delta * -0.4 * speed;
    r.r2z += delta * 0.2 * speed;
    r.r3y += delta * -0.5 * speed;
    r.r3z += delta * -0.3 * speed;
    r.pY += delta * 0.1 * speed;
    r.t += delta; // For the pulsing scale

    if (coreRef.current) {
      coreRef.current.rotation.y = r.coreY;
      coreRef.current.rotation.x = r.coreX;
      // Pulse scale
      const s = 1 + Math.sin(r.t * 2 * speed) * 0.05;
      coreRef.current.scale.set(s, s, s);
    }
    
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = r.r1x;
      ring1Ref.current.rotation.y = r.r1y;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = r.r2x;
      ring2Ref.current.rotation.z = r.r2z;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = r.r3y;
      ring3Ref.current.rotation.z = r.r3z;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = r.pY;
    }
  });

  return (
    <group 
      onPointerOver={() => setHovered(true)} 
      onPointerOut={() => setHovered(false)}
    >
      {/* Central Core */}
      <Icosahedron ref={coreRef} args={[1, 1]} scale={1.5}>
        <meshStandardMaterial color="#00ffff" wireframe emissive="#00ffff" emissiveIntensity={hovered ? 4 : 2} />
      </Icosahedron>
      
      {/* Inner Glowing Sphere */}
      <Sphere args={[1.2, 32, 32]}>
        <meshBasicMaterial color="#00ffff" transparent opacity={0.1} />
      </Sphere>

      {/* Orbiting Rings */}
      <Torus ref={ring1Ref} args={[2.5, 0.02, 16, 100]} rotation={[Math.PI / 4, 0, 0]}>
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1} />
      </Torus>
      <Torus ref={ring2Ref} args={[3.2, 0.01, 16, 100]} rotation={[0, Math.PI / 3, 0]}>
        <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={1} />
      </Torus>
      <Torus ref={ring3Ref} args={[4, 0.03, 16, 100]} rotation={[0, 0, Math.PI / 6]}>
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.5} wireframe />
      </Torus>

      {/* Data Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particles.length / 3} array={particles} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#ffffff" transparent opacity={0.5} sizeAttenuation />
      </points>
    </group>
  );
}

export function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={60} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      <color attach="background" args={['#000a14']} />
      <ambientLight intensity={0.2} />
      
      <Core />

      <EffectComposer>
        <DepthOfField focusDistance={0.01} focalLength={0.05} bokehScale={3} height={480} />
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={2.5} />
        <Noise opacity={0.05} />
        <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.004, 0.004)} />
      </EffectComposer>
    </>
  );
}

export default function Page8() {
  return (
    <div className="relative w-screen h-screen bg-transparent overflow-hidden text-[#00ffff] font-mono pointer-events-none">
      
      {/* HUD Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-8">
        <header className="flex justify-between items-start">
          <div className="border-l-4 border-[#00ffff] pl-4">
            <h1 className="text-4xl font-black tracking-tighter uppercase mb-2">Quantum Core</h1>
            <p className="text-sm tracking-widest opacity-70">SYS.STATE: UNSTABLE</p>
          </div>
          <div className="text-right flex flex-col items-end">
            <div className="w-16 h-16 border-2 border-dashed border-[#00ffff]/50 rounded-full animate-spin-slow"></div>
            <p className="mt-4 text-xs opacity-50">SYNC RATE: 99.9%</p>
          </div>
        </header>

        <div className="absolute top-1/2 left-8 -translate-y-1/2 pointer-events-auto">
          <motion.div 
            whileHover={{ x: 10, backgroundColor: 'rgba(0, 255, 255, 0.1)' }}
            className="w-48 border border-[#00ffff]/30 p-4 mb-4 backdrop-blur-sm cursor-crosshair transition-all"
          >
            <div className="text-xs opacity-50 mb-1">MODULE 01</div>
            <div className="font-bold">ISOTOPE EXTRACTION</div>
          </motion.div>
          <motion.div 
            whileHover={{ x: 10, backgroundColor: 'rgba(0, 255, 255, 0.1)' }}
            className="w-48 border border-[#00ffff]/30 p-4 backdrop-blur-sm cursor-crosshair transition-all"
          >
            <div className="text-xs opacity-50 mb-1">MODULE 02</div>
            <div className="font-bold">CORE OVERRIDE</div>
          </motion.div>
        </div>

        <footer className="flex justify-between items-end border-t border-[#00ffff]/20 pt-4">
          <div className="text-xs tracking-[0.2em] animate-pulse pointer-events-auto cursor-pointer hover:text-white transition-colors">
            {'>'} INITIALIZE OVERRIDE PROTOCOL
          </div>
          <div className="text-xs font-bold bg-[#00ffff] text-[#000a14] px-3 py-1">
            REC //
          </div>
        </footer>
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#00ffff]/10 pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-[#00ffff]/10 pointer-events-none"></div>
    </div>
  );
}
