import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Stars, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';

// The Accretion Disk (Thousands of particles swirling around a black hole)
function BlackHole() {
  const diskRef = useRef<THREE.Points>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  const particleCount = 20000;
  const particles = useMemo(() => {
    const temp = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Create a disk distribution
      const r = 2.5 + Math.random() * 8 + Math.random() * 2; // radius
      const theta = Math.random() * 2 * Math.PI; // angle
      const y = (Math.random() - 0.5) * 0.5 * (10 / r); // thickness tapered by radius

      temp[i * 3] = r * Math.cos(theta);
      temp[i * 3 + 1] = y;
      temp[i * 3 + 2] = r * Math.sin(theta);
    }
    return temp;
  }, []);

  const colors = useMemo(() => {
    const temp = new Float32Array(particleCount * 3);
    const colorInside = new THREE.Color('#ffffff');
    const colorMiddle = new THREE.Color('#ffaa00');
    const colorOutside = new THREE.Color('#ff0033');
    
    for (let i = 0; i < particleCount; i++) {
      const x = particles[i * 3];
      const z = particles[i * 3 + 2];
      const r = Math.sqrt(x * x + z * z);
      
      const mixedColor = new THREE.Color();
      if (r < 4) {
        mixedColor.lerpColors(colorInside, colorMiddle, Math.max(0, Math.min(1, (r - 2.5) / 1.5)));
      } else {
        mixedColor.lerpColors(colorMiddle, colorOutside, Math.max(0, Math.min(1, (r - 4) / 6.5)));
      }
      
      // Randomly dim some particles
      const intensity = 0.5 + Math.random() * 0.5;
      temp[i * 3] = mixedColor.r * intensity;
      temp[i * 3 + 1] = mixedColor.g * intensity;
      temp[i * 3 + 2] = mixedColor.b * intensity;
    }
    return temp;
  }, [particles]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (diskRef.current) {
      diskRef.current.rotation.y = t * -0.2;
    }
    // Subtle gravitational lensing wobble
    if (sphereRef.current) {
      sphereRef.current.scale.setScalar(1 + Math.sin(t * 5) * 0.01);
    }
  });

  return (
    <group rotation={[Math.PI / 8, 0, Math.PI / 16]}>
      {/* Event Horizon Void */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[2.4, 64, 64]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      
      {/* Accretion Disk */}
      <points ref={diskRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particleCount} array={particles} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={particleCount} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
    </group>
  );
}

// Cinematic Camera Controller
function CameraFlight() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const targetPos = useMemo(() => new THREE.Vector3(0, 2, 8), []);
  const currentPos = useMemo(() => new THREE.Vector3(0, 10, 30), []);
  
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Zoom in/out with scroll wheel
      targetPos.z += e.deltaY * 0.05;
      targetPos.z = Math.max(1.5, Math.min(35, targetPos.z)); // Clamp between 1.5 and 35
      targetPos.y = targetPos.z * 0.25; // Adjust height proportionally
    };
    
    window.addEventListener('wheel', handleWheel);
    return () => window.removeEventListener('wheel', handleWheel);
  }, [targetPos]);

  useFrame((state, delta) => {
    if (cameraRef.current) {
      // Lerp camera position smoothly
      currentPos.lerp(targetPos, delta * 4);
      cameraRef.current.position.copy(currentPos);
      
      // Add slight camera shake based on how close we are to the black hole (Z=1.5)
      const proximity = Math.max(0, 1 - (currentPos.z - 1.5) / 10);
      if (proximity > 0) {
        const shake = proximity * 0.05;
        cameraRef.current.position.x += (Math.random() - 0.5) * shake;
        cameraRef.current.position.y += (Math.random() - 0.5) * shake;
      }
      
      cameraRef.current.lookAt(0, 0, 0);
    }
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault fov={45} position={[0, 10, 30]} />;
}

export function Scene() {
  return (
    <>
      <CameraFlight />
      <color attach="background" args={['#000000']} />
      
      <BlackHole />
      <Stars radius={100} depth={50} count={10000} factor={4} saturation={1} fade speed={1} />
      
      <EffectComposer>
        <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} intensity={2.5} />
        <Noise opacity={0.03} />
      </EffectComposer>
    </>
  );
}

export default function Page3() {
  return (
    <div className="relative w-screen h-screen bg-transparent overflow-hidden text-white font-sans pointer-events-none">
      
      {/* Cinematic UI Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-between p-12">
        <header className="w-full text-center">
          <h1 className="text-sm tracking-[1em] uppercase text-white/50 animate-pulse">
            Singularity Approach
          </h1>
        </header>

        <footer className="w-full text-center">
          <p className="text-xl font-light tracking-widest text-white/80">
            "Beyond the event horizon, time and space exchange roles."
          </p>
          <div className="mt-8 flex justify-center gap-4">
             <div className="w-1 h-8 bg-gradient-to-b from-white/50 to-transparent"></div>
          </div>
        </footer>
      </div>
    </div>
  );
}
