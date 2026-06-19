import { useRef, useEffect } from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';
import gsap from 'gsap';

export default function Page4() {
  const container = useRef<HTMLDivElement>(null);
  
  // 10. Scroll-velocity based text skewing
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const skewVelocity = useTransform(smoothVelocity, [-1000, 1000], [-15, 15]);

  useEffect(() => {
    // 6. Distorted hover images (GSAP glitch)
    const images = document.querySelectorAll('.brutal-img');
    images.forEach(img => {
      img.addEventListener('mouseenter', () => {
        gsap.to(img, {
          x: () => Math.random() * 10 - 5,
          y: () => Math.random() * 10 - 5,
          filter: `drop-shadow(5px 0 0 red) drop-shadow(-5px 0 0 cyan)`,
          duration: 0.1,
          yoyo: true,
          repeat: 5
        });
      });
      img.addEventListener('mouseleave', () => {
        gsap.to(img, { x: 0, y: 0, filter: 'none', duration: 0.2 });
      });
    });
  }, []);

  return (
    // 5. High-contrast monochromatic palette
    <motion.div 
      ref={container}
      initial={{ filter: 'grayscale(100%)', opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-screen min-h-[200vh] bg-[#ebebeb] text-[#111111] font-mono overflow-hidden selection:bg-black selection:text-white"
    >
      {/* 2. Noise/Film Grain overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.15]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      <div className="pt-32 pb-20 px-8 flex flex-col gap-20">
        
        {/* 1. Massive Kinetic Typography & 3. Cursor text-inversion */}
        <motion.div style={{ skewY: skewVelocity }} className="mix-blend-exclusion z-40 text-white">
          <h1 className="text-[15vw] leading-[0.8] font-black uppercase tracking-tighter mix-blend-exclusion">
            BRUTAL
            <br />
            <span className="pl-20">SYSTEMS</span>
          </h1>
        </motion.div>

        {/* 7. Brutalist borders/shadows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 w-full max-w-7xl mx-auto z-10">
          <div className="border-4 border-black bg-white p-8 shadow-[16px_16px_0_0_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] transition-all">
            <h2 className="text-4xl font-bold uppercase mb-4 border-b-4 border-black pb-2">Function &gt; Form</h2>
            <p className="text-xl leading-relaxed">
              No decorative elements. No soft shadows. No rounded corners. Raw structural honesty. Exposing the underlying mechanics of the digital interface.
            </p>
          </div>
          
          <div className="border-4 border-black bg-[#ff2a6d] text-white p-8 shadow-[16px_16px_0_0_rgba(0,0,0,1)] overflow-hidden relative brutal-img">
            <h2 className="text-4xl font-bold uppercase mb-4 mix-blend-difference">Error 404: Comfort Not Found</h2>
            <div className="absolute inset-0 border-[20px] border-black opacity-20 pointer-events-none"></div>
            <p className="text-2xl font-black mix-blend-difference">
              01000010 01010010 01010101 01010100 01000001 01001100
            </p>
          </div>
        </div>

        {/* 4. Infinite Marquee strips (Custom CSS) */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: inline-block;
            white-space: nowrap;
            animation: marquee 10s linear infinite;
          }
          .animate-marquee-reverse {
            display: inline-block;
            white-space: nowrap;
            animation: marquee 10s linear infinite reverse;
          }
        `}</style>
        
        <div className="w-screen relative -left-8 mt-20 border-y-8 border-black bg-yellow-400 py-4 transform -rotate-2 z-20 overflow-hidden flex whitespace-nowrap">
          <div className="animate-marquee">
            <span className="text-6xl font-black uppercase mx-8">Aesthetics of the Raw //</span>
            <span className="text-6xl font-black uppercase mx-8">Anti-Design //</span>
            <span className="text-6xl font-black uppercase mx-8">Digital Brutalism //</span>
            <span className="text-6xl font-black uppercase mx-8">Aesthetics of the Raw //</span>
            <span className="text-6xl font-black uppercase mx-8">Anti-Design //</span>
            <span className="text-6xl font-black uppercase mx-8">Digital Brutalism //</span>
          </div>
        </div>
        
        <div className="w-screen relative -left-8 border-b-8 border-black bg-black text-white py-4 transform rotate-1 z-20 overflow-hidden flex whitespace-nowrap">
          <div className="animate-marquee-reverse">
            <span className="text-6xl font-black uppercase mx-8 text-transparent border-text" style={{ WebkitTextStroke: '2px white' }}>Unapologetic //</span>
            <span className="text-6xl font-black uppercase mx-8 text-transparent border-text" style={{ WebkitTextStroke: '2px white' }}>Functional //</span>
            <span className="text-6xl font-black uppercase mx-8 text-transparent border-text" style={{ WebkitTextStroke: '2px white' }}>Structural //</span>
            <span className="text-6xl font-black uppercase mx-8 text-transparent border-text" style={{ WebkitTextStroke: '2px white' }}>Unapologetic //</span>
            <span className="text-6xl font-black uppercase mx-8 text-transparent border-text" style={{ WebkitTextStroke: '2px white' }}>Functional //</span>
            <span className="text-6xl font-black uppercase mx-8 text-transparent border-text" style={{ WebkitTextStroke: '2px white' }}>Structural //</span>
          </div>
        </div>

        <div className="h-screen mt-20 flex items-center justify-center border-t-8 border-black pt-20">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-64 h-64 bg-black rounded-full text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black border-8 border-black transition-colors pointer-events-auto"
            >
              <span className="text-3xl font-black uppercase text-center">Back to<br/>Top</span>
            </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
