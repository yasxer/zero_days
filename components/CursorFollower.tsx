'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

/** 
 * CursorFollower Component
 * 
 * Implements a custom cursor with two elements:
 * 1. Inner Dot: Fast response, solid white.
 * 2. Outer Ring: Slower "laggy" response, yellow wireframe/glow.
 * 
 * Uses GSAP for high-performance animation.
 * Hides default cursor on body (handled in global CSS or layout).
 * Only visible on non-touch devices (handled via CSS media queries).
 */
const CursorFollower = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useGSAP(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    if (!cursor || !follower) return;

    // Center the elements initially
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });

    // Mouse movement handler
    const onMouseMove = (e: MouseEvent) => {
      // Fast movement for inner dot
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
      });

      // Slower movement for outer ring (lag effect)
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: "power2.out"
      });
    };

    // Hover detection
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over interactive elements
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('interactive');

      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  // Effect to handle scaling based on hover state
  useGSAP(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (isHovering) {
      // Scale up on hover
      gsap.to(cursor, { scale: 0.5, duration: 0.3 }); // Shrink dot
      gsap.to(follower, { 
        scale: 2, 
        backgroundColor: "rgba(244, 176, 0, 0.1)",
        borderColor: "rgba(244, 176, 0, 0.8)",
        duration: 0.3 
      });
    } else {
      // Reset
      gsap.to(cursor, { scale: 1, duration: 0.3 });
      gsap.to(follower, { 
        scale: 1, 
        backgroundColor: "transparent",
        borderColor: "rgba(244, 176, 0, 0.5)",
        duration: 0.3 
      });
    }
  }, [isHovering]);

  return (
    <>
      {/* Inner Dot */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      />
      
      {/* Outer Ring */}
      <div 
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 border border-[#F4B000]/50 rounded-full pointer-events-none z-[9998] hidden md:block shadow-[0_0_10px_rgba(244,176,0,0.3)]"
      />
    </>
  );
};

export default CursorFollower;
