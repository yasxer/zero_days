'use client';

import Link from 'next/link';
import { iconMap } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface DepartmentCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const DepartmentCard = ({ id, title, description, icon }: DepartmentCardProps) => {
  const IconComponent = iconMap[icon];
  const ref = useRef<HTMLDivElement>(null);

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link href={`/departments/${id}`} className="block h-full perspective-1000">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="relative bg-gray-900 border border-gray-800 rounded-lg p-6 h-full flex flex-col group"
      >
        {/* Glowing Border Effect */}
        <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#F4B000] group-hover:shadow-[0_0_30px_rgba(244,176,0,0.15)] transition-all duration-300 pointer-events-none" />
        
        <div 
          className="mb-6 text-gray-400 group-hover:text-[#F4B000] transition-colors duration-300"
          style={{ transform: "translateZ(20px)" }}
        >
          {IconComponent ? <IconComponent size={48} strokeWidth={1.5} /> : <span className="text-4xl">?</span>}
        </div>
        
        <h3 
          className="text-xl font-bold text-white mb-3 group-hover:text-[#F4B000] transition-colors"
          style={{ transform: "translateZ(30px)" }}
        >
          {title}
        </h3>
        
        <p 
          className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed"
          style={{ transform: "translateZ(20px)" }}
        >
          {description}
        </p>
        
        <div 
          className="flex items-center text-sm font-medium text-gray-500 group-hover:text-white transition-colors"
          style={{ transform: "translateZ(20px)" }}
        >
          Learn more <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </div>
      </motion.div>
    </Link>
  );
};

export default DepartmentCard;
