import { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Text, Float, PerspectiveCamera, PresentationControls } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import * as THREE from 'three';

function ParticleVortex() {
  const count = 2000;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const [color, setColor] = useState('#05d9e8');
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  useEffect(() => {
    const handleOverride = (e: any) => {
      if (e.detail === 1) { setColor('#ff2a6d'); setSpeedMultiplier(0.2); }
      if (e.detail === 2) { setColor('#05d9e8'); setSpeedMultiplier(1); }
      if (e.detail === 3) { setColor('#ffffff'); setSpeedMultiplier(5); }
    };
    window.addEventListener('portal-override', handleOverride);
    return () => window.removeEventListener('portal-override', handleOverride);
  }, []);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.pow(Math.random(), 0.5) * 20; // Dense center, fades out
      const speed = 0.005 + Math.random() * 0.01;
      const offset = Math.random() * Math.PI * 2; // Phase offset
      const zOffset = (Math.random() - 0.5) * 4; // Thickness
      temp.push({ angle, radius, speed, offset, zOffset });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    const t = state.clock.elapsedTime * speedMultiplier;
    
    particles.forEach((particle, i) => {
      // Swirling math
      const currentAngle = particle.angle + t * particle.speed + particle.offset;
      const spiralRadius = particle.radius + Math.sin(t * 2 + particle.offset) * 0.5;
      
      const x = Math.cos(currentAngle) * spiralRadius;
      const y = Math.sin(currentAngle) * spiralRadius;
      const z = particle.zOffset + Math.sin(t * particle.speed * 5 + particle.offset) * 2;

      dummy.position.set(x, y, z);
      
      const s = 0.5 + Math.sin(t + particle.offset) * 0.5; // Pulsing size
      dummy.scale.set(s, s, s);
      dummy.rotation.set(t, t, t);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
    
    // Tilt the galaxy slightly
    mesh.current!.rotation.x = THREE.MathUtils.lerp(mesh.current!.rotation.x, -0.5, 0.05);
    mesh.current!.rotation.y = THREE.MathUtils.lerp(mesh.current!.rotation.y, t * 0.1, 0.05);
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <octahedronGeometry args={[0.3, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} roughness={0.1} metalness={0.8} />
    </instancedMesh>
  );
}

export function Scene() {
  const { camera } = useThree();

  useEffect(() => {
    const handleOverride = (e: any) => {
      if (e.detail === 1) {
        gsap.to(camera.position, { z: 5, duration: 2, ease: "power2.inOut" });
      } else if (e.detail === 2) {
        gsap.to(camera.position, { z: 15, duration: 2, ease: "power2.inOut" });
      } else if (e.detail === 3) {
        gsap.to(camera.position, { z: 30, duration: 2, ease: "power2.inOut" });
      }
    };
    window.addEventListener('portal-override', handleOverride);
    return () => window.removeEventListener('portal-override', handleOverride);
  }, [camera]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={60} />
      <color attach="background" args={['#01012b']} />
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#ff2a6d" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#05d9e8" />
      
      <PresentationControls
        global={true}
        cursor={true}
        snap={true}
        speed={2}
        zoom={1.2}
        rotation={[0, 0, 0]}
        polar={[-Math.PI / 3, Math.PI / 3]}
        azimuth={[-Math.PI, Math.PI]}
      >
        <ParticleVortex />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
      </PresentationControls>

      {/* 4. Postprocessing Bloom */}
      <EffectComposer autoClear={true}>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={2.5} />
        <Noise opacity={0.02} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
}

export default function Page1() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-transparent pointer-events-none">
      {/* 2. Dynamic Grid Background */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* 3D Canvas Context Removed */}

      {/* 5. UI Overlay with GSAP/Framer Motion Text Split & Glitch */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-24 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ff2a6d] to-[#05d9e8] tracking-tighter uppercase glitch-hover pointer-events-auto cursor-pointer">
            The Portal
          </h1>
          <p className="mt-4 text-xl text-cyan-200/60 font-mono tracking-widest uppercase">
            Initialize Sequence 01
          </p>
        </motion.div>

        {/* 6. 3D Tilt Cards using Framer Motion */}
        <div className="flex gap-6 mt-12 pointer-events-auto">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, rotateY: 15, rotateX: -10 }}
              onClick={() => window.dispatchEvent(new CustomEvent('portal-override', { detail: i }))}
              className="w-32 h-40 glass-panel rounded-lg flex items-center justify-center cursor-pointer border-[#05d9e8]/30 hover:border-[#ff2a6d]/80 transition-colors"
              style={{ transformPerspective: 1000 }}
            >
              <span className="text-[#05d9e8] font-mono opacity-50 pointer-events-none">{`SYS.${i}`}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
