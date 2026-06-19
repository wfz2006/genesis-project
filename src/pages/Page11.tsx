import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float, Environment, Text, Sparkles, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, DepthOfField, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

// 4. Interactive point light attached to cursor
function CursorLight() {
  const lightRef = useRef<THREE.PointLight>(null);
  
  useFrame(({ mouse, viewport }) => {
    if (lightRef.current) {
      const x = (mouse.x * viewport.width) / 2;
      const y = (mouse.y * viewport.height) / 2;
      lightRef.current.position.lerp(new THREE.Vector3(x, y, 2), 0.1);
    }
  });

  return <pointLight ref={lightRef} intensity={2} color="#00ffff" distance={10} />;
}

// 1. Complex 3D crystal meshes & 2. Physical transmission materials
function Crystal({ position, scale, rotationSpeed }: any) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += rotationSpeed.x;
      ref.current.rotation.y += rotationSpeed.y;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        {/* Scale irregularly to make it look like a shard */}
        <MeshTransmissionMaterial 
          backside
          samples={4}
          thickness={2}
          chromaticAberration={1} // 3. Chromatic dispersion
          anisotropy={0.5}
          roughness={0}
          clearcoat={1}
          clearcoatRoughness={0}
          color="#e0ffff"
          envMapIntensity={3}
        />
      </mesh>
    </Float>
  );
}

export function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
      <color attach="background" args={['#050505']} />
      <ambientLight intensity={0.1} />
      
      <CursorLight />
      <Environment preset="night" />

      {/* Crystals */}
      <Crystal position={[0, 0, 0]} scale={[1, 3, 1]} rotationSpeed={{ x: 0.001, y: 0.005 }} />
      <Crystal position={[-3, 1, -2]} scale={[0.8, 2, 0.8]} rotationSpeed={{ x: 0.005, y: -0.002 }} />
      <Crystal position={[3, -1, -1]} scale={[1.2, 1.5, 0.5]} rotationSpeed={{ x: -0.002, y: 0.004 }} />
      <Crystal position={[-1, -2, 1]} scale={[0.5, 1, 0.5]} rotationSpeed={{ x: 0.01, y: 0.01 }} />

      {/* 10. Floating geometry behind */}
      <Sparkles count={100} scale={10} size={2} speed={0.2} color="#00ffff" opacity={0.5} />

      <Text position={[0, 0, -4]} fontSize={3} color="#ffffff" material-toneMapped={false} fillOpacity={0.1} strokeWidth={0.02} strokeColor="#00ffff">
        DATA.CAVE
      </Text>

      {/* 7. Depth of Field blurring & Bloom */}
      <EffectComposer>
        <DepthOfField focusDistance={0} focalLength={0.05} bokehScale={2} height={480} />
        <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} intensity={1} />
      </EffectComposer>
    </>
  );
}

export default function Page11() {
  return (
    // 5. Dark cavernous background & 8. Crisp sharp typography
    <div className="relative w-screen h-screen bg-transparent pointer-events-none text-[#e0ffff] font-space overflow-hidden">
      
      {/* 3D Canvas Context Removed */}

      <div className="absolute inset-0 z-10 p-12 pointer-events-none flex flex-col justify-between">
        <header className="flex justify-between items-center w-full">
          <div className="text-sm tracking-[0.5em] uppercase opacity-70">Sector 11</div>
          <div className="w-12 h-12 border border-[#00ffff]/30 rounded-full flex items-center justify-center">
             <div className="w-2 h-2 bg-[#00ffff] rounded-full animate-pulse"></div>
          </div>
        </header>

        {/* 6. Glassmorphism UI panels */}
        <div className="self-end max-w-sm pointer-events-auto">
          <div className="glass-panel bg-black/40 border border-[#00ffff]/20 backdrop-blur-xl p-8 rounded-lg shadow-[0_0_30px_rgba(0,255,255,0.1)]">
            <h2 className="text-2xl font-bold mb-4 tracking-widest uppercase text-[#00ffff]">Refraction Index</h2>
            <p className="text-sm opacity-80 leading-loose mb-6">
              Analyzing the chromatic dispersion of data through crystalline structures. Information is bent, separated, and illuminated.
            </p>
            <button 
              onClick={() => {
                const data = "GENESIS SYSTEM LOG\n\nDATE: 2084.11.05\nSTATUS: CRITICAL\n\nThe crystalline structures hold memories of a past civilization. They are not data, but consciousness frozen in geometric perfection.";
                const blob = new Blob([data], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'genesis_data.txt';
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="w-full py-3 border border-[#00ffff]/50 text-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-colors uppercase tracking-widest text-xs font-bold"
            >
              Extract Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
