import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function PolaroidCard({ memory, onClick, index }) {
  const [transform, setTransform] = useState({
    rotation: 0,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    zIndex: 1,
    loaded: false
  });

  useEffect(() => {
    const isMobile = window.innerWidth < 640;
    const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
    
    // Compute random rotation range based on viewport width constraints
    let maxRotation = 6;
    if (isMobile) maxRotation = 3;
    else if (isTablet) maxRotation = 4.5;
    
    const rotation = (Math.random() * maxRotation * 2) - maxRotation;
    const scale = 0.92 + (Math.random() * 0.12); // 0.92 to 1.04
    
    // Add small random pixel shifts for a natural, human-arranged feel
    const maxOffset = isMobile ? 8 : 16;
    const offsetX = (Math.random() * maxOffset * 2) - maxOffset;
    const offsetY = (Math.random() * maxOffset * 2) - maxOffset;
    
    const zIndex = Math.floor(Math.random() * 20) + 10; // offset z-index range (10-30)

    setTransform({
      rotation,
      scale,
      offsetX,
      offsetY,
      zIndex,
      loaded: true
    });
  }, [memory.id]);

  if (!transform.loaded) {
    return null; // Don't render until random styles are computed on mount
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.85, rotate: transform.rotation * 1.5 }}
      animate={{ 
        opacity: 1, 
        scale: transform.scale, 
        rotate: transform.rotation,
        x: transform.offsetX,
        y: transform.offsetY,
      }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay: index * 0.08, // Stagger effect
      }}
      whileHover={{
        scale: 1.06,
        rotate: transform.rotation * 0.15, // Straighten towards 0deg
        zIndex: 50,
        boxShadow: '0 16px 48px rgba(0, 0, 0, 0.45)',
        transition: { type: 'spring', stiffness: 180, damping: 20 }
      }}
      onClick={() => onClick(memory)}
      className="relative overflow-hidden aspect-[4/3] sm:aspect-square w-full rounded-md border border-white/10 shadow-lg cursor-pointer select-none group hover:z-[99] flex flex-col justify-end"
      style={{
        zIndex: transform.zIndex,
        willChange: 'transform, box-shadow'
      }}
    >
      {/* Background Soft Sepia / Warm tint overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#7C5C3A]/5 to-[#C9A84C]/5 mix-blend-color-burn pointer-events-none z-10" />

      {/* Floating Image filling container */}
      <img 
        src={memory.src} 
        alt={memory.caption}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Elegant dark gradient overlay at the bottom for caption readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90 transition-opacity duration-300 z-10 pointer-events-none" />

      {/* Elegant Caption Overlay inside the image container */}
      <div className="absolute bottom-0 inset-x-0 p-4 z-20 flex flex-col justify-end text-center sm:text-left pointer-events-none">
        <p className="font-display italic text-[#FAF5EE] text-base sm:text-lg leading-tight tracking-wide">
          {memory.caption}
        </p>
      </div>
    </motion.div>
  );
}
