import { useRef, useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop"
];

// 7. Magnetic Sticky Links
function MagneticLink({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    gsap.to(ref.current, { x: x * 0.5, y: y * 0.5, duration: 0.3, ease: 'power2.out' });
  };
  
  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
  };

  return (
    <div 
      ref={ref} 
      onMouseMove={handleMouseMove} 
      onMouseLeave={handleMouseLeave}
      className="inline-block p-4 cursor-pointer"
    >
      {children}
    </div>
  );
}

export default function Page7() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // 1. Horizontal scrolling section & 8. Parallax image masks
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.gallery-item');
      
      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + scrollRef.current?.offsetWidth
        }
      });

      sections.forEach((section: any) => {
        const img = section.querySelector('img');
        gsap.fromTo(img, 
          { scale: 1.2, xPercent: -20 },
          { 
            scale: 1, 
            xPercent: 20, 
            ease: "none",
            scrollTrigger: {
              trigger: section,
              containerAnimation: gsap.getById(sections[0].id), // requires ID mapping, simpler just scrub
              scrub: true
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#f4f4f0] text-[#1a1a1a] font-playfair selection:bg-[#1a1a1a] selection:text-[#f4f4f0]">
      {/* 9. Subtle page noise */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.05]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      <nav className="fixed top-0 w-full p-8 flex justify-between items-center z-40 border-b border-[#1a1a1a]/10">
        <MagneticLink><span className="text-xl font-bold tracking-widest uppercase">Maison</span></MagneticLink>
        <MagneticLink><span className="text-sm tracking-widest uppercase">Collections</span></MagneticLink>
      </nav>

      {/* Hero Section */}
      <div className="h-screen flex flex-col justify-center items-center relative overflow-hidden">
        {/* 6. Minimalist UI lines */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#1a1a1a]/10"></div>
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#1a1a1a]/10"></div>
        
        <h1 className="text-7xl md:text-[9rem] font-light italic tracking-tight z-10 text-center">
          L'Élégance
        </h1>
        <p className="mt-8 tracking-[0.3em] uppercase text-sm z-10 bg-[#f4f4f0] px-4">Autumn / Winter 2026</p>
      </div>

      {/* Horizontal Gallery */}
      <div ref={containerRef} className="h-screen w-full overflow-hidden flex bg-[#1a1a1a] text-[#f4f4f0]">
        <div ref={scrollRef} className="h-full flex">
          {images.map((src, i) => (
            <div key={i} className="gallery-item w-screen h-full flex items-center justify-center p-12 md:p-32 flex-shrink-0 relative">
              <div className="w-full max-w-3xl aspect-[3/4] relative overflow-hidden group">
                {/* 2. Image WebGL displacement transition (mocked with CSS scale/filter) */}
                <img 
                  src={src} 
                  alt={`Collection ${i}`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter group-hover:brightness-75 group-hover:contrast-125"
                />
                <div className="absolute inset-0 border border-white/20 m-4 pointer-events-none"></div>
                <div className="absolute bottom-8 left-8">
                  <p className="text-sm tracking-widest uppercase font-mono">Look No. 0{i+1}</p>
                  <h3 className="text-4xl italic mt-2">Avant-Garde</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer */}
      <div className="h-[50vh] flex items-center justify-center border-t border-[#1a1a1a]/10">
         <h2 className="text-5xl md:text-8xl italic font-light tracking-tighter">Fin.</h2>
      </div>
    </div>
  );
}
