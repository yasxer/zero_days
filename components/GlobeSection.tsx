'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * GlobeSection Component
 * 
 * Renders a lightweight 3D-style rotating globe using HTML5 Canvas.
 * Represents "Global Security Reach".
 */
const GlobeSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    
    // Globe configuration
    const globeRadius = Math.min(width, height) * 0.35;
    const dots: { x: number; y: number; z: number; size: number }[] = [];
    const DOT_COUNT = 600;
    const ROTATION_SPEED = 0.0015;

    // Initialize dots on a sphere
    for (let i = 0; i < DOT_COUNT; i++) {
      const phi = Math.acos(-1 + (2 * i) / DOT_COUNT);
      const theta = Math.sqrt(DOT_COUNT * Math.PI) * phi;
      
      dots.push({
        x: globeRadius * Math.cos(theta) * Math.sin(phi),
        y: globeRadius * Math.sin(theta) * Math.sin(phi),
        z: globeRadius * Math.cos(phi),
        size: Math.random() * 1.5 + 0.5
      });
    }

    let rotation = 0;
    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Center of the canvas
      const cx = width / 2;
      const cy = height / 2;

      rotation += ROTATION_SPEED;

      // Soft 3D Lighting (Radial Gradient Background)
      const gradient = ctx.createRadialGradient(cx, cy, globeRadius * 0.2, cx, cy, globeRadius * 1.2);
      gradient.addColorStop(0, 'rgba(244, 176, 0, 0.05)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      dots.forEach(dot => {
        // Rotate around Y axis
        const x = dot.x * Math.cos(rotation) - dot.z * Math.sin(rotation);
        const z = dot.z * Math.cos(rotation) + dot.x * Math.sin(rotation);
        
        // Simple perspective projection
        const scale = 300 / (300 + z); // Perspective scale
        const px = cx + x * scale;
        const py = cy + dot.y * scale;
        
        // Draw dot
        // Alpha based on Z depth (fades out at the back)
        const alpha = (z + globeRadius) / (2 * globeRadius); 
        const opacity = Math.max(0.1, alpha * alpha); // Non-linear fade for better depth

        ctx.beginPath();
        ctx.arc(px, py, dot.size * scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 176, 0, ${opacity})`; // Yellow dots
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          className="z-10 order-2 md:order-1"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-white">Global Security Reach</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Our network spans across continents, providing real-time threat intelligence and rapid response capabilities. We monitor the digital landscape 24/7 to ensure your operations remain secure, no matter where you are.
          </p>
          <div className="flex gap-8">
            <div>
              <div className="text-3xl font-bold text-[#F4B000]">24/7</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Monitoring</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F4B000]">Global</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Coverage</div>
            </div>
          </div>
        </motion.div>

        {/* Globe Canvas */}
        <motion.div 
          className="h-[400px] w-full relative order-1 md:order-2"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <canvas ref={canvasRef} className="w-full h-full" />
        </motion.div>

      </div>
    </section>
  );
};

export default GlobeSection;
