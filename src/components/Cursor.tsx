import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor({ color = '#05d9e8' }: { color?: string }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Use motion values for smoother, higher-performance tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs for the main cursor and trailing ring
  const cursorX = useSpring(mouseX, { stiffness: 1000, damping: 50, mass: 0.1 });
  const cursorY = useSpring(mouseY, { stiffness: 1000, damping: 50, mass: 0.1 });

  const ringX = useSpring(mouseX, { stiffness: 150, damping: 15, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 15, mass: 0.5 });

  // Additional trails
  const trail1X = useSpring(mouseX, { stiffness: 100, damping: 20, mass: 0.8 });
  const trail1Y = useSpring(mouseY, { stiffness: 100, damping: 20, mass: 0.8 });
  const trail2X = useSpring(mouseX, { stiffness: 80, damping: 25, mass: 1.2 });
  const trail2Y = useSpring(mouseY, { stiffness: 80, damping: 25, mass: 1.2 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Make it magnetic to links, buttons, and anything with pointer cursor
      if (window.getComputedStyle(target).cursor === 'pointer' || target.tagName === 'A' || target.tagName === 'BUTTON') {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Trails */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full mix-blend-difference pointer-events-none z-[9996]"
        style={{ x: trail2X, y: trail2Y, translateX: '-50%', translateY: '-50%', backgroundColor: color, opacity: 0.3 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full mix-blend-difference pointer-events-none z-[9997]"
        style={{ x: trail1X, y: trail1Y, translateX: '-50%', translateY: '-50%', backgroundColor: color, opacity: 0.6 }}
      />

      {/* Main outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full border-2 mix-blend-difference pointer-events-none z-[9998] flex items-center justify-center"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%', borderColor: isHovered ? color : 'rgba(255,255,255,0.5)' }}
        animate={{
          scale: isClicked ? 0.8 : isHovered ? 1.5 : 1,
          opacity: isHovered ? 0.8 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Glow inner effect on hover */}
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.2, scale: 1 }}
            className="w-full h-full rounded-full"
            style={{ backgroundColor: color }}
          />
        )}
      </motion.div>

      {/* Core dot */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 rounded-full mix-blend-difference pointer-events-none z-[9999]"
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%', backgroundColor: color }}
        animate={{
          scale: isClicked ? 0.5 : isHovered ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </>
  );
}
