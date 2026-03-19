import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

// A sharp, elegant origami paper plane SVG path
const ORIGAMI_PATH = "M 22,2 L 2,8 L 9,11 L 22,2 Z M 22,2 L 12,22 L 9,11 L 22,2 Z M 9,11 L 9,17 L 12,13 L 9,11 Z";

const Cursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const cursorRef = useRef(null);
  const scrollTimeout = useRef(null);

  // Using framer-motion springs for 0.10s lag (stiffness/damping tuned for specific feel)
  const mouseX = useSpring(0, { stiffness: 400, damping: 28 });
  const mouseY = useSpring(0, { stiffness: 400, damping: 28 });

  // For calculating rotation based on velocity direction
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let lastX = 0;
    let lastY = 0;
    
    const handleMouseMove = (e) => {
      const cx = e.clientX;
      const cy = e.clientY;
      
      // Calculate angle of movement
      const dx = cx - lastX;
      const dy = cy - lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        // Convert dx,dy to degrees. Default arrow points top-right (approx 45 deg or so).
        // Paper plane points roughly top-right in its internal coordinates. Let's normalize it.
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        // Add 45 deg offset because the SVG naturally points top-right
        setRotation(angle + 45);
      }

      lastX = cx;
      lastY = cy;

      mouseX.set(cx - 12);
      mouseY.set(cy - 12);
      rawX.set(cx);
      rawY.set(cy);
    };

    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => setIsScrolling(false), 150);
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, .interactive, .studio-card');
      if (target) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, rawX, rawY]);

  return (
    <motion.div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[10000] mix-blend-difference hidden md:flex items-center justify-center"
      style={{ x: mouseX, y: mouseY, rotate: isHovering ? rotation - 25 : rotation }}
      animate={{
        scale: isHovering ? 1.2 : isScrolling ? 0.9 : 1,
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Glow behind plane */}
      {isHovering && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-studio-gold rounded-full blur-md opacity-30 w-full h-full scale-150"
        />
      )}
      
      {/* SVG Paper Plane */}
      <svg 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill={isHovering ? "#c9a84c" : "#d6cfc4"} 
        xmlns="http://www.w3.org/2000/svg"
        className={`transition-all duration-200 ${isScrolling ? 'drop-shadow-[0_0_8px_rgba(201,168,76,0.4)]' : ''}`}
      >
        {/* Simple single path to represent the plane, making it easy to see the angle */}
        <path d={ORIGAMI_PATH} stroke="#c9a84c" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
};

export default Cursor;
