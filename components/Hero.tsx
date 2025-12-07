'use client';

import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import InteractiveTape from './InteractiveTape';

/**
 * Hero Component
 * 
 * Features:
 * - Entrance animations (Framer Motion).
 * - 3D Parallax effect (Framer Motion).
 * - Interactive Tape.
 */
const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse position for parallax (0 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Handle mouse move for parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Calculate normalized position (-1 to 1)
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;
    
    mouseX.set(x);
    mouseY.set(y);
  };

  // Smooth spring animation for parallax values
  const springConfig = { damping: 30, stiffness: 100 };
  const xSpring = useSpring(mouseX, springConfig);
  const ySpring = useSpring(mouseY, springConfig);

  // Transform values for different layers
  const titleX = useTransform(xSpring, [-1, 1], [20, -20]);
  const titleY = useTransform(ySpring, [-1, 1], [20, -20]);
  
  const tapeX = useTransform(xSpring, [-1, 1], [-40, 40]);
  const tapeY = useTransform(ySpring, [-1, 1], [-10, 10]);
  const tapeRotate = useTransform(xSpring, [-1, 1], [-3, -1]);

  // Move these transforms to the top level to follow Rules of Hooks
  const titleRotateX = useTransform(ySpring, [-1, 1], [5, -5]);
  const titleRotateY = useTransform(xSpring, [-1, 1], [-5, 5]);

  // Entrance Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 50, damping: 20 }
    }
  };

  return (
    <motion.div 
      ref={containerRef}
      className="relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-[#111111] text-white perspective-1000"
      onMouseMove={handleMouseMove}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{
        background: 'radial-gradient(circle at center, #1a1a1a 0%, #050505 100%)',
        perspective: '1000px'
      }}
    >
      {/* Small top text */}
      <motion.p 
        className="text-gray-400 text-lg mb-4 tracking-[0.5em] uppercase font-light z-10"
        variants={itemVariants}
        style={{ x: titleX, y: titleY }}
      >
        Hi there,
      </motion.p>

      {/* Big Center Title with 3D effect */}
      <motion.div 
        className="relative z-10 text-center font-black leading-[0.85] select-none mb-12"
        variants={itemVariants}
        style={{ 
          x: titleX, 
          y: titleY,
          rotateX: titleRotateX,
          rotateY: titleRotateY,
        }}
      >
        <h1 
          className="text-[18vw] md:text-[14rem] tracking-tighter text-white"
          style={{
            textShadow: '0 10px 30px rgba(0,0,0,0.5), 0 0 0px rgba(255,255,255,0.1)'
          }}
        >
          ZERO
        </h1>
        <h1 
          className="text-[18vw] md:text-[14rem] tracking-tighter text-white"
          style={{
            textShadow: '0 10px 30px rgba(0,0,0,0.5), 0 0 0px rgba(255,255,255,0.1)'
          }}
        >
          DAY
        </h1>
      </motion.div>

      {/* Interactive Tape BELOW the title */}
      <motion.div 
        className="w-full max-w-[120%] z-20 interactive"
        variants={itemVariants}
        style={{ 
          x: tapeX, 
          y: tapeY,
          rotate: tapeRotate
        }}
      >
        <InteractiveTape onHoverChange={() => {}} />
      </motion.div>

      {/* Status Indicator */}
      <motion.div 
        className="mt-16 flex items-center gap-2 text-gray-500 text-sm tracking-widest z-10"
        variants={itemVariants}
        style={{ x: titleX, y: titleY }}
      >
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        SYSTEMS ONLINE
      </motion.div>

      {/* Background Grid/Noise */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} 
      />

    </motion.div>
  );
};

export default Hero;
