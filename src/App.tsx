import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';

import Cursor from './components/Cursor';

// DOM Components
const Page1 = lazy(() => import('./pages/Page1'));
const Page2 = lazy(() => import('./pages/Page2'));
const Page3 = lazy(() => import('./pages/Page3'));
const Page4 = lazy(() => import('./pages/Page4'));
const Page5 = lazy(() => import('./pages/Page5'));
const Page6 = lazy(() => import('./pages/Page6'));
const Page7 = lazy(() => import('./pages/Page7'));
const Page8 = lazy(() => import('./pages/Page8'));
const Page9 = lazy(() => import('./pages/Page9'));
const Page10 = lazy(() => import('./pages/Page10'));
const Page11 = lazy(() => import('./pages/Page11'));
const Page12 = lazy(() => import('./pages/Page12'));

// Scene Components (3D)
const Page1Scene = lazy(() => import('./pages/Page1').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page2Scene = lazy(() => import('./pages/Page2').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page3Scene = lazy(() => import('./pages/Page3').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page4Scene = lazy(() => import('./pages/Page4').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page5Scene = lazy(() => import('./pages/Page5').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page6Scene = lazy(() => import('./pages/Page6').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page7Scene = lazy(() => import('./pages/Page7').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page8Scene = lazy(() => import('./pages/Page8').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page9Scene = lazy(() => import('./pages/Page9').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page10Scene = lazy(() => import('./pages/Page10').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page11Scene = lazy(() => import('./pages/Page11').then(m => ({ default: (m as any).Scene || (() => null) })));
const Page12Scene = lazy(() => import('./pages/Page12').then(m => ({ default: (m as any).Scene || (() => null) })));

const pages = [
  { path: '/', name: '1. The Portal (Cyberpunk)', component: Page1, scene: Page1Scene },
  { path: '/page-2', name: '2. Liquid Dreams', component: Page2, scene: Page2Scene },
  { path: '/page-3', name: '3. Cosmic Journey', component: Page3, scene: Page3Scene },
  { path: '/page-4', name: '4. Brutalist Manifesto', component: Page4, scene: Page4Scene },
  { path: '/page-5', name: '5. Organic Zen', component: Page5, scene: Page5Scene },
  { path: '/page-6', name: '6. Retro Synthwave', component: Page6, scene: Page6Scene },
  { path: '/page-7', name: '7. Luxury Fashion', component: Page7, scene: Page7Scene },
  { path: '/page-8', name: '8. Quantum Core', component: Page8, scene: Page8Scene },
  { path: '/page-9', name: '9. Surreal Dreamscape', component: Page9, scene: Page9Scene },
  { path: '/page-10', name: '10. Y2K Acid', component: Page10, scene: Page10Scene },
  { path: '/page-11', name: '11. Crystal Data Cave', component: Page11, scene: Page11Scene },
  { path: '/page-12', name: '12. The Grand Finale', component: Page12, scene: Page12Scene },
];

function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full p-6 flex gap-4 overflow-x-auto z-50 bg-black/50 backdrop-blur-md border-b border-white/10 pointer-events-auto">
      {pages.map((p, i) => (
        <Link key={i} to={p.path} className="text-sm text-white/70 hover:text-white transition-colors whitespace-nowrap">
          {p.name}
        </Link>
      ))}
    </nav>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {pages.map((p, i) => {
          const Component = p.component;
          return (
            <Route 
              key={i} 
              path={p.path} 
              element={
                <Suspense fallback={<div className="w-screen h-screen bg-black flex items-center justify-center text-[#05d9e8] font-mono animate-pulse">LOADING_DATA_CORE...</div>}>
                  <Component />
                </Suspense>
              } 
            />
          );
        })}
      </Routes>
    </AnimatePresence>
  );
}

function SceneRenderer({ pathname }: { pathname: string }) {
  const currentPage = pages.find(p => p.path === pathname) || pages[0];
  const SceneComponent = currentPage.scene;

  return (
    <Suspense fallback={null}>
      <SceneComponent />
    </Suspense>
  );
}

function CanvasContainer() {
  const location = useLocation();
  
  return (
    <div className="fixed inset-0 z-0 pointer-events-auto">
      <Canvas 
        dpr={[1, 1.5]} 
        gl={{ powerPreference: "high-performance", antialias: false, alpha: false, preserveDrawingBuffer: false, autoClear: true }} 
        shadows
      >
        <SceneRenderer key={location.pathname} pathname={location.pathname} />
      </Canvas>
    </div>
  );
}

function App() {
  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <Cursor color="#05d9e8" />
      <Navigation />
      
      {/* 3D Canvas Layer */}
      <CanvasContainer />

      {/* DOM Layer */}
      <div className="relative z-10 pointer-events-none">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
