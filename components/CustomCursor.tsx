'use client';

import { useEffect, useState } from 'react';

interface CustomCursorProps {
  isHoveringInteractive: boolean;
}

const CustomCursor = ({ isHoveringInteractive }: CustomCursorProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Attach to window to track movement, but we'll control visibility via parent or CSS if needed.
    // The requirement says "In the hero section only". 
    // However, tracking window is smoother. We can hide it via CSS if not in hero, 
    // but passing a prop or checking elementFromPoint is complex.
    // A simpler way: The Hero component will render this, and we only show it when hovering Hero.
    // But `mousemove` on window is better for performance than on a div.
    
    window.addEventListener('mousemove', updateCursor);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    >
      {/* Outer Circle */}
      <div
        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 transition-all duration-300 ease-out
          ${isHoveringInteractive ? 'w-16 h-16 bg-white/10' : 'w-8 h-8 bg-transparent'}
        `}
      />
      
      {/* Inner Dot */}
      <div
        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F4B000] transition-all duration-200 ease-out
          ${isHoveringInteractive ? 'w-4 h-4' : 'w-2 h-2'}
        `}
      />
    </div>
  );
};

export default CustomCursor;
