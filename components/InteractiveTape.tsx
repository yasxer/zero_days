'use client';

import { useState } from 'react';

interface InteractiveTapeProps {
  onHoverChange: (isHovering: boolean) => void;
}

/**
 * InteractiveTape Component
 * 
 * Renders a strip of repeating text where each character reacts individually to hover.
 * 
 * Customization:
 * - Tape Color: Change `bg-[#F4B000]` (Yellow)
 * - Hover Color: Change `hover:bg-[#D72638]` (Red)
 * - Text: Change the `text` variable string.
 */
const InteractiveTape = ({ onHoverChange }: InteractiveTapeProps) => {
  // Create a long string of repeated text
  const text = "WE ARE OPEN ".repeat(20);
  // Split into individual characters for per-letter hover effects
  const chars = text.split("");

  return (
    <div 
      className="w-full overflow-hidden bg-[#F4B000] py-2 select-none transform -skew-x-12 shadow-[0_10px_20px_rgba(0,0,0,0.5)] border-y-4 border-black"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      <div className="flex justify-center whitespace-nowrap">
        {chars.map((char, i) => (
          <span
            key={i}
            // Per-letter hover effect:
            // - hover:bg-[#D72638] -> Changes background to red
            // - hover:text-white -> Changes text to white
            // - hover:scale-125 -> Zooms in slightly
            // - hover:z-10 -> Brings letter to front
            className="
              inline-block px-[1px] text-xl font-black text-black transition-all duration-100 cursor-none
              hover:bg-[#D72638] hover:text-white hover:scale-125 hover:z-10 hover:shadow-[0_0_10px_rgba(215,38,56,0.8)]
            "
          >
            {/* Render non-breaking space for spaces to maintain layout */}
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default InteractiveTape;
