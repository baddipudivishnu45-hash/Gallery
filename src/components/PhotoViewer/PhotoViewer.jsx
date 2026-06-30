import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useParticles } from '../../hooks/useParticles';

export default function PhotoViewer({ memory, onClose, onPrev, onNext }) {
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const canvasRef = useRef(null);
  const { startParticles, stopParticles } = useParticles();

  // Trigger birthday sparkles
  useEffect(() => {
    if (memory && memory.id === 6 && canvasRef.current) {
      const timer = setTimeout(() => {
        if (canvasRef.current) {
          startParticles(canvasRef.current);
        }
      }, 150);
      return () => {
        clearTimeout(timer);
        stopParticles();
      };
    } else {
      stopParticles();
    }
  }, [memory, startParticles, stopParticles]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Lock scroll on background while open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onNext, onPrev, onClose]);

  // Touch swipe gestures
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const deltaX = touchStartX.current - touchEndX.current;
    const threshold = 50; // swipe threshold in pixels
    if (deltaX > threshold) {
      onNext(); // swipe left -> next memory
    } else if (deltaX < -threshold) {
      onPrev(); // swipe right -> previous memory
    }
  };

  if (!memory) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 backdrop-blur-xl px-4 sm:px-12 select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Sparks particles canvas */}
        {memory.id === 6 && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-30"
          />
        )}

        {/* Close Button (top-right) */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 text-cream/70 rounded-full hover:text-cream hover:bg-white/10 active:scale-95 transition-all duration-300"
          title="Close Viewer"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Floating Navigation Controls (Hidden on narrow viewports but visible on hover or tablet/desktop) */}
        <div className="absolute inset-x-4 sm:inset-x-8 top-1/2 -translate-y-1/2 hidden sm:flex justify-between pointer-events-none z-40">
          {/* Left Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="pointer-events-auto p-3 text-cream/50 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 hover:text-cream hover:bg-black/60 hover:scale-105 transition-all duration-300 active:scale-90"
            title="Previous Memory"
          >
            <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="pointer-events-auto p-3 text-cream/50 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 hover:text-cream hover:bg-black/60 hover:scale-105 transition-all duration-300 active:scale-90"
            title="Next Memory"
          >
            <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
          </button>
        </div>

        {/* Content Container (Blank Polaroid Focus View) */}
        <div className="flex flex-col items-center max-w-5xl w-full">
          
          {/* Selected Polaroid Frame */}
          <motion.div
            key={memory.id} // Keys ensure animate trigger between page updates
            initial={{ scale: 0.88, opacity: 0, rotate: -1 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 220,
              damping: 24
            }}
            onClick={(e) => e.stopPropagation()} // Prevent close on clicking photo
            className="max-w-[90vw] md:max-w-4xl flex flex-col items-center justify-center z-40 transition-all duration-300 max-h-[85vh]"
          >
            {/* Main Image */}
            <div className="relative overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.8)] border border-stone-800 bg-black">
              <img
                src={memory.src}
                alt=""
                className="w-full h-full object-contain max-h-[68vh] md:max-h-[72vh]"
              />
              {/* Subtle visual grade filter overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none mix-blend-overlay" />
            </div>

            {/* Polaroid caption text - Only for keepsake 6 */}
            {memory.id === 6 && (
              <div className="w-full text-center mt-6 select-none z-50">
                <p className="font-handwritten text-amber-100 text-3xl sm:text-5xl tracking-wide rotate-[-1deg] inline-block drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                  <span className="font-semibold animate-pulse">
                    Advance Happiest Birthday! 🎂✨
                  </span>
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Tap/Click backdrop to close */}
        <div className="absolute inset-0 -z-10 cursor-zoom-out" onClick={onClose} />
      </motion.div>
    </AnimatePresence>
  );
}
