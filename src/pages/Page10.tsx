import { useRef } from 'react';
import { motion } from 'framer-motion';
// 3. Interactive peelable stickers (Framer Motion drag)
function DraggableSticker({ src, initialPos, rotation }: any) {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -1000, right: 1000, top: -1000, bottom: 1000 }}
      dragElastic={0}
      dragMomentum={false}
      style={{ left: initialPos.x, top: initialPos.y }}
      initial={{ rotate: rotation }}
      whileHover={{ scale: 1.1, cursor: "grab" }}
      whileTap={{ scale: 0.9, cursor: "grabbing" }}
      className="absolute z-30 w-32 h-32 md:w-48 md:h-48 drop-shadow-2xl pointer-events-auto"
    >
      <div className="w-full h-full bg-[#ff00ff] rounded-full border-4 border-[#00ffff] flex items-center justify-center overflow-hidden transform-gpu">
        <span className="text-2xl font-black text-[#00ffff] text-center uppercase rotate-[-15deg]">{src}</span>
      </div>
    </motion.div>
  );
}

export default function Page10() {
  return (
    // 2. Bright, clashing acidic colors & 7. Warped grid background (CSS)
    <div className="relative w-screen min-h-screen bg-[#ccff00] overflow-hidden text-[#ff00ff] font-extrabold selection:bg-[#00ffff] selection:text-[#ff00ff]">
      
      {/* Background warped grid */}
      <div className="absolute inset-0 z-0 opacity-30" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, #ff00ff 25%, transparent 25%, transparent 75%, #ff00ff 75%, #ff00ff), repeating-linear-gradient(45deg, #ff00ff 25%, #ccff00 25%, #ccff00 75%, #ff00ff 75%, #ff00ff)',
        backgroundPosition: '0 0, 20px 20px',
        backgroundSize: '40px 40px',
        animation: 'warpGrid 10s linear infinite'
      }}></div>

      <style>{`
        @keyframes warpGrid {
          0% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.2) rotate(10deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
      `}</style>

      {/* Stickers */}
      <DraggableSticker src="Wow!" initialPos={{ x: 100, y: 100 }} rotation={-10} />
      <DraggableSticker src="Click Me" initialPos={{ x: window.innerWidth - 200, y: 200 }} rotation={15} />
      <DraggableSticker src="2000" initialPos={{ x: 200, y: window.innerHeight - 200 }} rotation={-5} />

      {/* Main Content */}
      <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center pointer-events-none">
        
        {/* 6. Chrome Balloon Text (simulated with CSS text-shadow/gradients) & 9. Bubblegum Pop */}
        <motion.div
          animate={{ y: [-20, 20, -20], rotate: [-2, 2, -2] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-center"
        >
          <h1 className="text-[12vw] leading-none uppercase tracking-tighter" style={{
            WebkitTextStroke: '4px #00ffff',
            textShadow: '10px 10px 0px #00ffff, 20px 20px 0px #ff00ff',
            background: '-webkit-linear-gradient(top, #ffffff 0%, #cccccc 50%, #666666 51%, #000000 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Y2K
          </h1>
          <h2 className="text-[8vw] leading-none uppercase text-[#ff00ff]" style={{ textShadow: '5px 5px 0px #00ffff' }}>
            Acid Rain
          </h2>
        </motion.div>

      </div>

      {/* 8. Marquee text in chaotic placement (Custom CSS) */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 8s linear infinite;
        }
        .animate-marquee-reverse {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 10s linear infinite reverse;
        }
      `}</style>
      
      <div className="absolute top-[20%] w-[120%] -left-[10%] rotate-6 z-20 bg-[#00ffff] border-y-8 border-[#ff00ff] py-2 shadow-2xl pointer-events-none overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee">
           <span className="text-4xl font-black text-[#ff00ff] uppercase mx-4">Digital Chaos //</span>
           <span className="text-4xl font-black text-[#ff00ff] uppercase mx-4">Nostalgia Overload //</span>
           <span className="text-4xl font-black text-[#ff00ff] uppercase mx-4">Drag The Stickers //</span>
           <span className="text-4xl font-black text-[#ff00ff] uppercase mx-4">Digital Chaos //</span>
           <span className="text-4xl font-black text-[#ff00ff] uppercase mx-4">Nostalgia Overload //</span>
           <span className="text-4xl font-black text-[#ff00ff] uppercase mx-4">Drag The Stickers //</span>
        </div>
      </div>

      <div className="absolute bottom-[20%] w-[120%] -left-[10%] -rotate-3 z-20 bg-[#ff00ff] border-y-8 border-[#00ffff] py-2 shadow-2xl pointer-events-none overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee-reverse">
           <span className="text-4xl font-black text-[#ccff00] uppercase mx-4">Dial-up Sounds //</span>
           <span className="text-4xl font-black text-[#ccff00] uppercase mx-4">Future Is Now //</span>
           <span className="text-4xl font-black text-[#ccff00] uppercase mx-4">Error 404 //</span>
           <span className="text-4xl font-black text-[#ccff00] uppercase mx-4">Dial-up Sounds //</span>
           <span className="text-4xl font-black text-[#ccff00] uppercase mx-4">Future Is Now //</span>
           <span className="text-4xl font-black text-[#ccff00] uppercase mx-4">Error 404 //</span>
        </div>
      </div>

    </div>
  );
}
