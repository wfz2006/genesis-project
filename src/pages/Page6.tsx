import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import { PerspectiveCamera, Grid, Stars } from '@react-three/drei';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { gsap } from 'gsap';

const SunShader = {
  uniforms: {
    time: { value: 0 }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    varying vec2 vUv;
    void main() {
      vec3 colorTop = vec3(1.0, 0.9, 0.1); // Bright yellow/orange
      vec3 colorBottom = vec3(1.0, 0.0, 0.5); // Hot pink
      vec3 color = mix(colorBottom, colorTop, vUv.y);
      float alpha = 1.0;
      
      // Retro sun horizontal cutouts
      if (vUv.y < 0.5) {
        float y = vUv.y * 2.0; // Scale 0 to 0.5 -> 0 to 1
        float linePhase = fract((y - time * 0.05) * 10.0);
        float lineThickness = smoothstep(0.0, 1.0, y) * 0.7 + 0.05;
        if (linePhase > lineThickness) {
          alpha = 0.0;
        }
      }
      
      gl_FragColor = vec4(color, alpha);
    }
  `
};

function RetroSun() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const speedRef = useRef(2);
  const timeRef = useRef(0);

  useEffect(() => {
    const handleSpeed = (e: any) => { speedRef.current = e.detail; };
    window.addEventListener('synthwave-speed', handleSpeed);
    return () => window.removeEventListener('synthwave-speed', handleSpeed);
  }, []);
  
  useFrame((state, delta) => {
    if (materialRef.current) {
      // Accumulate time based on overdrive speed
      timeRef.current += delta * (speedRef.current * 0.5);
      materialRef.current.uniforms.time.value = timeRef.current;
    }
  });

  return (
    <mesh position={[0, 4, -30]}>
      <circleGeometry args={[14, 64]} />
      <shaderMaterial 
        ref={materialRef}
        transparent 
        uniforms={THREE.UniformsUtils.clone(SunShader.uniforms)}
        vertexShader={SunShader.vertexShader}
        fragmentShader={SunShader.fragmentShader}
      />
    </mesh>
  );
}

function InfiniteGrid() {
  const gridRef = useRef<THREE.Group>(null);
  const speedRef = useRef(2);

  useEffect(() => {
    const handleSpeed = (e: any) => { speedRef.current = e.detail; };
    window.addEventListener('synthwave-speed', handleSpeed);
    return () => window.removeEventListener('synthwave-speed', handleSpeed);
  }, []);

  useFrame((state, delta) => {
    if (gridRef.current) {
      // Move grid towards camera.
      // Wrap around every 2 units (the sectionSize) to make it infinite without visual snapping.
      gridRef.current.position.z = (gridRef.current.position.z + delta * speedRef.current) % 2;
    }
  });

  return (
    <group ref={gridRef}>
      <Grid
        position={[0, -2, -15]} // Offset Z slightly so fade origin is optimal
        args={[100, 100]}
        cellSize={0.5}
        cellThickness={1}
        cellColor="#ff00ff"
        sectionSize={2}
        sectionThickness={1.5}
        sectionColor="#00ffff"
        fadeDistance={40}
        fadeStrength={1.5}
      />
    </group>
  );
}

function CameraRig() {
  const speedRef = useRef(2);

  useEffect(() => {
    const handleSpeed = (e: any) => { speedRef.current = e.detail; };
    window.addEventListener('synthwave-speed', handleSpeed);
    return () => window.removeEventListener('synthwave-speed', handleSpeed);
  }, []);

  useFrame((state) => {
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;
    
    // Smooth Parallax: Gently sway the camera based on mouse movement
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, pointerX * 2, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 2 + pointerY * 1.5, 0.05);
    
    // Warp speed FOV effect: increase FOV dramatically when speed increases
    // Max speed is 15, base is 2. (15 - 2) = 13.
    const targetFov = 60 + ((speedRef.current - 2) / 13) * 60; // Up to 120 FOV
    const perspectiveCamera = state.camera as THREE.PerspectiveCamera;
    perspectiveCamera.fov = THREE.MathUtils.lerp(perspectiveCamera.fov, targetFov, 0.08);
    perspectiveCamera.updateProjectionMatrix();

    // Always look steadily at the horizon center
    state.camera.lookAt(0, 2, -30);
  });
  
  return null;
}

export function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 5]} fov={60} />
      <CameraRig />
      
      {/* Deep retro violet sky */}
      <color attach="background" args={['#050014']} />
      
      {/* Background stars */}
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={1} fade speed={1} />
      
      {/* 3D Elements */}
      <RetroSun />
      <InfiniteGrid />

      {/* Premium Cinematic Post-Processing */}
      <EffectComposer>
        {/* Soft, wide bloom for glowing neon */}
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.8} mipmapBlur />
        {/* Very subtle chromatic aberration for a premium vintage lens feel (no headache-inducing double vision) */}
        <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.001, 0.001)} />
        {/* Darkens edges to focus attention on the center */}
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
}

export default function Page6() {
  const [overdrive, setOverdrive] = useState(false);

  const handleOverdrive = () => {
    if (overdrive) return;
    setOverdrive(true);
    
    // GSAP animation for smooth acceleration and deceleration of the grid
    let speedObj = { val: 2 };
    gsap.to(speedObj, {
      val: 15, // Lowered from 35 to prevent Wagon-Wheel illusion (stroboscopic effect)
      duration: 1.5,
      ease: "power3.in",
      onUpdate: () => window.dispatchEvent(new CustomEvent('synthwave-speed', { detail: speedObj.val })),
      onComplete: () => {
        gsap.to(speedObj, {
          val: 2,
          duration: 3,
          ease: "power2.out",
          onUpdate: () => window.dispatchEvent(new CustomEvent('synthwave-speed', { detail: speedObj.val })),
          onComplete: () => setOverdrive(false)
        });
      }
    });
  };

  return (
    <div className="relative w-screen h-screen bg-transparent overflow-hidden font-sans pointer-events-none">
      
      {/* Premium Glassmorphism UI Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-16 pointer-events-none">
        
        <header className="flex justify-between items-start w-full">
          <div>
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#ff00ff] to-[#00ffff] drop-shadow-[0_0_20px_rgba(255,0,255,0.4)]">
              OUTRUN
            </h1>
            <h2 className="text-xl md:text-2xl font-light tracking-[0.6em] text-white mt-2 opacity-90">
              SYNTHWAVE_OS
            </h2>
          </div>
          
          <div className="text-right flex flex-col items-end">
            <div className="text-[#00ffff] font-mono tracking-widest text-xs md:text-sm opacity-70 mb-3">
              SYS. STATUS: OPTIMAL
            </div>
            <div className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-[#ff00ff] animate-pulse"></div>
              <div className="w-2 h-2 rounded-full bg-[#00ffff] animate-pulse delay-75"></div>
              <div className="w-2 h-2 rounded-full bg-white animate-pulse delay-150"></div>
            </div>
          </div>
        </header>

        <footer className="flex justify-center mb-4 md:mb-10 pointer-events-auto">
          <button 
            onClick={handleOverdrive}
            disabled={overdrive}
            className={`
              relative overflow-hidden px-10 py-4 md:px-16 md:py-5 rounded-full
              border border-white/20 backdrop-blur-xl
              text-white font-bold tracking-[0.3em] uppercase text-sm md:text-base
              transition-all duration-500
              hover:shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:border-[#00ffff]/50
              ${overdrive 
                ? 'bg-white/10 scale-95 shadow-[0_0_60px_rgba(255,0,255,0.7)] border-[#ff00ff]/60' 
                : 'bg-black/30 hover:bg-white/10'}
            `}
          >
            <span className="relative z-10 text-shadow-sm">
              {overdrive ? 'WARP SPEED ACTIVE' : 'ENGAGE OVERDRIVE'}
            </span>
            
            {/* Glossy reflection for the glass button */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/15 to-transparent rounded-t-full"></div>
          </button>
        </footer>
      </div>
    </div>
  );
}
