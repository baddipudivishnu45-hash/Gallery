import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { memories } from '../../data/memories';

export default function PolaroidFilmstrip({ onSelectCard }) {
  const containerRef = useRef(null);
  const isHoveredRef = useRef(false);
  const isInteractingRef = useRef(false);
  const lastScrollTimeRef = useRef(0);
  const isAutoScrollingUpdate = useRef(false);

  // Replicate memories 3 times for a seamless, infinite looping scroll
  const extendedMemories = [
    ...memories.map((m, i) => ({ ...m, uniqueKey: `${m.id}-set0-${i}` })),
    ...memories.map((m, i) => ({ ...m, uniqueKey: `${m.id}-set1-${i}` })),
    ...memories.map((m, i) => ({ ...m, uniqueKey: `${m.id}-set2-${i}` })),
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Set scroll position to the beginning of the middle set once layout loads
    const initScroll = () => {
      if (container) {
        const setWidth = container.scrollWidth / 3;
        container.scrollLeft = setWidth;
      }
    };

    const initTimeout = setTimeout(initScroll, 100);

    let animationFrameId;
    const speed = 0.55; // Pixels per frame (slow, dreamy movement speed)

    const scrollLoop = () => {
      if (!container) return;

      const setWidth = container.scrollWidth / 3;

      // Infinite wrapping check:
      // If we scroll past the end of the middle set, wrap backward by exactly one set's width
      if (container.scrollLeft >= setWidth * 2) {
        container.scrollLeft -= setWidth;
      }
      // If we scroll before the start of the middle set, wrap forward by one set's width
      else if (container.scrollLeft <= setWidth * 0.8) {
        container.scrollLeft += setWidth;
      }

      // Check if we should auto-scroll (idle for 2.5s and not hovered/interacted)
      const now = Date.now();
      const timeSinceManualScroll = now - lastScrollTimeRef.current;
      const shouldAutoScroll = timeSinceManualScroll > 2500 && !isHoveredRef.current && !isInteractingRef.current;

      if (shouldAutoScroll) {
        isAutoScrollingUpdate.current = true;
        container.scrollLeft += speed;
      }

      animationFrameId = requestAnimationFrame(scrollLoop);
    };

    animationFrameId = requestAnimationFrame(scrollLoop);

    return () => {
      clearTimeout(initTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Detect manual user scrolling to set inactivity timer
  const handleScroll = () => {
    if (isAutoScrollingUpdate.current) {
      isAutoScrollingUpdate.current = false;
    } else {
      lastScrollTimeRef.current = Date.now();
    }
  };

  // Drag-to-scroll implementation for desktop users
  const handleMouseDown = (e) => {
    const container = containerRef.current;
    if (!container) return;

    isInteractingRef.current = true;
    lastScrollTimeRef.current = Date.now();

    const startX = e.pageX - container.offsetLeft;
    const scrollLeft = container.scrollLeft;

    const handleMouseMove = (moveEvent) => {
      if (!isInteractingRef.current) return;
      lastScrollTimeRef.current = Date.now();
      const x = moveEvent.pageX - container.offsetLeft;
      const walk = (x - startX) * 1.5; // Drag speed multiplier
      container.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUp = () => {
      isInteractingRef.current = false;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Keyboard scroll assistance
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!containerRef.current) return;
      const scrollAmount = 300;
      if (e.key === 'ArrowRight') {
        lastScrollTimeRef.current = Date.now();
        containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft') {
        lastScrollTimeRef.current = Date.now();
        containerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Mouse wheel override for horizontal navigation
  const handleWheel = (e) => {
    if (containerRef.current) {
      lastScrollTimeRef.current = Date.now();
      // Scroll horizontal by vertical delta
      containerRef.current.scrollLeft += e.deltaY * 0.8;
    }
  };

  const handleCardHover = (hovered) => {
    isHoveredRef.current = hovered;
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-[#291E1A] via-[#1D1412] to-[#140D0B] text-[#FAF5EE] overflow-hidden select-none flex flex-col justify-between py-8">
      
      {/* Background paper texture/overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10 bg-cover mix-blend-overlay z-0" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }} 
      />


      {/* Soft elegant header */}
      <div className="text-center mt-12 z-20 px-4">
        <motion.h2 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display italic text-3xl sm:text-4xl text-[#FAF5EE]/90 tracking-wide"
        >
          Rakshi's Keepsakes
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xs sm:text-sm text-[#FAF5EE]/70 font-light tracking-[0.2em] uppercase mt-2"
        >
          Hover to pause • Drag or swipe to explore
        </motion.p>
        <div className="w-12 h-[1px] bg-amber-500/30 mx-auto mt-4" />
      </div>

      {/* Main Coverflow Container Stage */}
      <div className="relative w-full h-[60vh] flex items-center z-10 my-auto">
        
        {/* The Hanging Rope/Clothesline */}
        <div className="absolute top-[32%] left-0 right-0 h-[2px] bg-gradient-to-r from-stone-800 via-stone-500/50 to-stone-800 shadow-[0_1px_2px_rgba(0,0,0,0.4)] z-20 pointer-events-none" />

        {/* Scrollable track */}
        <div 
          ref={containerRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onWheel={handleWheel}
          className="w-full h-full overflow-x-scroll scrollbar-none flex items-center gap-12 sm:gap-20 px-[32vw] sm:px-[40vw] py-12 cursor-grab active:cursor-grabbing"
          style={{ 
            perspective: '1200px',
            transformStyle: 'preserve-3d'
          }}
        >
          {extendedMemories.map((memory, index) => (
            <FilmstripCard 
              key={memory.uniqueKey}
              memory={memory}
              index={index}
              containerRef={containerRef}
              onClick={onSelectCard}
              onHover={handleCardHover}
            />
          ))}
        </div>
      </div>

      {/* Helpful controls footer */}
      <div className="text-center z-20 px-4 mb-4">
        <p className="font-display italic text-[#FAF5EE]/50 text-xs sm:text-sm tracking-widest font-light">
          — Click/Tap to open • Press Arrow keys or scroll —
        </p>
      </div>

    </div>
  );
}

/* FilmstripCard representing each blank Polaroid card */
function FilmstripCard({ memory, index, containerRef, onClick, onHover }) {
  const cardRef = useRef(null);
  const dragStartPos = useRef({ x: 0, y: 0 });

  // useScroll hooks linked to individual card scroll progress
  const { scrollXProgress } = useScroll({
    container: containerRef,
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Calculate 3D curves based on distance from screen center
  const scale = useTransform(scrollXProgress, [0.15, 0.25, 0.5, 0.75, 0.85], [0.72, 0.82, 1.12, 0.82, 0.72]);
  const rotateY = useTransform(scrollXProgress, [0.15, 0.25, 0.5, 0.75, 0.85], [-35, -28, 0, 28, 35]);
  const z = useTransform(scrollXProgress, [0.15, 0.25, 0.5, 0.75, 0.85], [-200, -100, 0, -100, -200]);
  const opacity = useTransform(scrollXProgress, [0.15, 0.25, 0.5, 0.75, 0.85], [0.35, 0.55, 1, 0.55, 0.35]);
  const y = useTransform(scrollXProgress, [0.15, 0.25, 0.5, 0.75, 0.85], [20, 10, 0, 10, 20]);

  const swayDelay = `${(index * 0.35).toFixed(1)}s`;

  // Track click vs. drag movement to prevent accidental popup trigger on drag release
  const handleMouseDown = (e) => {
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = (e) => {
    const deltaX = Math.abs(e.clientX - dragStartPos.current.x);
    const deltaY = Math.abs(e.clientY - dragStartPos.current.y);
    if (deltaX < 6 && deltaY < 6) {
      onClick(memory);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        scale,
        rotateY,
        z,
        opacity,
        y,
        transformStyle: 'preserve-3d',
        animationDelay: swayDelay,
      }}
      whileHover={{ 
        scale: 1.16,
        rotateY: 0,
        z: 50,
        zIndex: 40,
        transition: { duration: 0.25, ease: 'easeOut' }
      }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      className="relative flex-shrink-0 w-60 sm:w-68 bg-white p-3 pb-10 rounded-[3px] shadow-[0_12px_28px_rgba(0,0,0,0.6)] border border-stone-200/80 cursor-pointer snap-center select-none group flex flex-col items-center animate-[sway_6s_ease-in-out_infinite]"
    >
      {/* Wooden Peg overlay */}
      <div 
        className="absolute -top-[18px] left-1/2 -translate-x-1/2 w-3 h-9 bg-gradient-to-b from-[#8B5A2B] via-[#CD853F] to-[#5C4033] rounded-[1px] border border-[#5C4033] shadow-md z-30 flex items-center justify-center pointer-events-none"
        style={{ transform: 'translateZ(10px)' }}
      >
        <div className="absolute top-[12px] w-3.5 h-1 border-y border-stone-400 bg-stone-500 rounded-[1px]" />
      </div>

      {/* Photo inside */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#1E1715] rounded-[1px] shadow-inner border border-stone-100 flex items-center justify-center">
        <img 
          src={memory.src} 
          alt=""
          loading="lazy"
          className="w-full h-full object-cover grayscale-[10%] contrast-[105%] group-hover:grayscale-0 transition-all duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#7C5C3A]/5 mix-blend-color-burn pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent pointer-events-none" />
      </div>

      {/* Blank caption area at the bottom of the card */}
      <div className="h-6 sm:h-8 w-full" />
    </motion.div>
  );
}
