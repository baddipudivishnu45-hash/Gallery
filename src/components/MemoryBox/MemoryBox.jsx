import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { useParticles } from '../../hooks/useParticles';
import { memories } from '../../data/memories';
export default function MemoryBox({ onComplete, onOpenStart }) {
  const containerRef = useRef(null);
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const lightRaysRef = useRef(null);
  const contentRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [highlight, setHighlight] = useState({ x: 50, y: 50 });
  const { startParticles, stopParticles } = useParticles();

  // Handle prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    return () => {
      stopParticles();
    };
  }, [stopParticles]);

  // Track cursor position to tilt the box slightly and shift light glare
  const handleMouseMove = (e) => {
    if (isOpen) return;
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Smooth tilt angles (maximum 6 degrees)
    const tiltX = (y / (rect.height / 2)) * -6;
    const tiltY = (x / (rect.width / 2)) * 6;
    setTilt({ x: tiltX, y: tiltY });

    // Glare coordinates map (0% to 100%)
    const pctX = ((e.clientX - rect.left) / rect.width) * 100;
    const pctY = ((e.clientY - rect.top) / rect.height) * 100;
    setHighlight({ x: pctX, y: pctY });
  };

  // Track finger position on touch screens to simulate hover-tilt
  const handleTouchMove = (e) => {
    if (isOpen || !e.touches || e.touches.length === 0) return;
    const touch = e.touches[0];
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = touch.clientX - rect.left - rect.width / 2;
    const y = touch.clientY - rect.top - rect.height / 2;

    // Smooth touch tilt (maximum 6 degrees)
    const tiltX = (y / (rect.height / 2)) * -6;
    const tiltY = (x / (rect.width / 2)) * 6;
    setTilt({ x: tiltX, y: tiltY });

    // Specular shine map
    const pctX = ((touch.clientX - rect.left) / rect.width) * 100;
    const pctY = ((touch.clientY - rect.top) / rect.height) * 100;
    setHighlight({ x: pctX, y: pctY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHighlight({ x: 50, y: 50 });
  };

  const handleOpenSequence = () => {
    if (hasOpened) return;
    setHasOpened(true);
    setIsHovered(false); // Reset hover state once clicked to clean animations



    if (onOpenStart) {
      onOpenStart();
    }

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Step 1: Slide lid off and release keepsakes
    setIsOpen(true);

    // Step 2: Fade in golden light leak
    if (lightRaysRef.current) {
      gsap.to(lightRaysRef.current, { opacity: 0.9, duration: 0.6, ease: 'power2.out' });
    }

    // Step 3: Burst particle sparks
    const boxRect = boxRef.current ? boxRef.current.getBoundingClientRect() : null;
    if (canvasRef.current) {
      startParticles(canvasRef.current, boxRect);
    }

    // Step 4: Miniature keepsakes pictures slide up staggered
    const polaroidItems = contentRef.current ? contentRef.current.querySelectorAll('.mini-polaroid') : [];
    gsap.fromTo(polaroidItems,
      { y: 80, opacity: 0, scale: 0.8, rotate: (i) => (i - 1.5) * 8 },
      {
        y: -110,
        opacity: 1,
        scale: 1.1,
        stagger: 0.12,
        duration: 1.0,
        ease: 'power2.out',
        delay: 0.1
      }
    );

    // Step 5: Zoom/Transition to gallery
    setTimeout(() => {
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 1.15,
        duration: 0.7,
        ease: 'power2.inOut',
        onComplete: onComplete
      });
    }, 2500);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center bg-cream px-4 overflow-hidden select-none"
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Background chocolate/charcoal studio gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#201713] via-[#3B2C24] to-[#201713] opacity-98 z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,192,96,0.05)_0%,transparent_60%)] pointer-events-none z-0" />

      {/* Sparks particles canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-45"
      />

      {/* Main Interactive Stage */}
      <div
        className="relative z-10 flex flex-col items-center justify-center"
        style={{ perspective: '1000px' }}
      >
        {/* Interactive 2D Box Container (with subtle pseudo-3D mouse/touch tilt) */}
        <div
          ref={boxRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => { if (!hasOpened) setIsHovered(true); }}
          onMouseLeave={() => { setIsHovered(false); handleMouseLeave(); }}

          onTouchStart={(e) => {
            if (!hasOpened) {
              setIsHovered(true);
              handleTouchMove(e);
            }
          }}
          onTouchMove={(e) => {
            if (!hasOpened) {
              handleTouchMove(e);
            }
          }}
          onTouchEnd={() => {
            setIsHovered(false);
            handleMouseLeave();
          }}

          onClick={handleOpenSequence}
          className="group relative flex flex-col items-center justify-end w-72 h-56 sm:w-96 sm:h-72 cursor-pointer transition-all duration-300 ease-out [--base-height:112px] sm:[--base-height:144px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            willChange: 'transform'
          }}
        >
          {/* Floor Shadow (shifts with mouse tilt) */}
          <div
            className="absolute -bottom-4 w-[90%] h-6 bg-black/40 rounded-full filter blur-md transition-all duration-300 pointer-events-none z-0"
            style={{
              transform: `translate3d(${tilt.y * -1.2}px, ${tilt.x * 1.2}px, -10px)`,
              opacity: isOpen ? 0.15 : 0.6
            }}
          />

          {/* Volumetric Light Leak (Behind cards) */}
          <div
            ref={lightRaysRef}
            className="absolute bottom-24 w-64 h-48 pointer-events-none opacity-0 z-5 transition-opacity duration-500"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <defs>
                <radialGradient id="glow-grad" cx="50%" cy="100%" r="50%">
                  <stop offset="0%" stopColor="#FAF0C8" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#C9A84C" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#FAF5EE" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="50" cy="100" rx="60" ry="40" fill="url(#glow-grad)" />
            </svg>
          </div>

          {/* Staggered Rising Miniature Pictures (z-index 10, sits behind base front and lid) */}
          <div
            ref={contentRef}
            className="absolute bottom-16 inset-x-0 flex justify-center items-end h-40 pointer-events-none z-10"
          >
            {[1, 2, 3, 4].map((i) => {
              const memory = memories[i - 1]; // Use first 4 memories

              // Custom peek logic for the first card when box is closed but hovered
              let cardTransform = `translateX(${(i - 2.5) * 16}px) translateY(85px)`;
              let cardOpacity = 0;
              let cardRotation = 0;

              if (isOpen) {
                // Once opened, GSAP handles the animation, so we leave it to run
                cardTransform = `translateX(${(i - 2.5) * 16}px)`;
              } else if (isHovered && i === 2) {
                // Determine responsive translateY peek offsets
                const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
                const targetY = isMobile ? 10 : -5;

                // If hovered and closed, make the middle card peek up significantly
                cardTransform = `translateX(${(i - 2.5) * 16}px) translateY(${targetY}px)`;
                cardOpacity = 0.98;
                cardRotation = 6;
              }

              return (
                <div
                  key={i}
                  className="mini-polaroid absolute w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden border border-white/20 shadow-xl transition-all duration-500 ease-out z-20 bg-[#25160B]"
                  style={{
                    transform: isOpen
                      ? cardTransform
                      : `${cardTransform} rotate(${cardRotation}deg)`,
                    opacity: isOpen ? undefined : cardOpacity,
                    willChange: 'transform, opacity'
                  }}
                >
                  <img
                    src={memory.src}
                    alt=""
                    className="w-full h-full object-cover grayscale-[15%] contrast-[105%]"
                  />
                  {/* Overlay shadow gradient inside the image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </div>
              );
            })}
          </div>

          {/* BOX LID PANEL (Fades and slides up on click, lifts slightly on hover - z-index 30 in front of cards and base) */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 w-[102%] h-12 sm:h-16 rounded-t border border-[#5A4432] shadow-md flex items-center justify-center z-30 transition-all duration-500 ease-out transform overflow-visible ${
              isOpen
                ? 'translate-y-[-160px] scale-95 opacity-0 pointer-events-none'
                : isHovered
                  ? 'translate-y-[-50px] sm:translate-y-[-70px]'
                  : 'translate-y-0'
            }`}
            style={{
              bottom: 'var(--base-height)',
              background: 'linear-gradient(to bottom, #8C6F56 0%, #765B44 100%)',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Paper noise grain */}
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-cover bg-no-repeat z-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
            }} />

            {/* Specular Glare Reflection */}
            <div
              className="absolute inset-0 pointer-events-none mix-blend-screen opacity-15 transition-opacity duration-300 z-10"
              style={{
                background: `radial-gradient(circle at ${highlight.x}% ${highlight.y}%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 65%)`
              }}
            />

            {/* Minimal Gold Vertical Ribbon Wrap */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-4 bg-gradient-to-r from-[#FAF0C8] via-[#D4AF37] to-[#AA7C11] opacity-90 z-5" />

            {/* Gold Clasp (Top half of the split lock plate) */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-4 bg-brass border-t border-x border-[#aa7c11] rounded-t-sm shadow-[0_-1px_2px_rgba(0,0,0,0.15)] z-40"
              style={{ transform: 'translate3d(0, 0, 2px)' }}
            />
          </div>

          {/* BOX BASE FRONT PANEL (z-index 20 overlays the cards, but sits behind the lid) */}
          <div
            className="relative w-full h-28 sm:h-36 rounded-b border-t border-[#b2936f]/20 shadow-xl flex items-center justify-center z-20 overflow-hidden"
            style={{
              background: 'linear-gradient(to bottom, #7C5F45 0%, #634B34 100%)',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Paper noise grain */}
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-cover bg-no-repeat z-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
            }} />

            {/* Specular Glare Reflection */}
            <div
              className="absolute inset-0 pointer-events-none mix-blend-screen opacity-15 transition-opacity duration-300 z-10"
              style={{
                background: `radial-gradient(circle at ${highlight.x}% ${highlight.y}%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 65%)`
              }}
            />

            {/* Matching Vertical Gold Ribbon Wrap */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-4 bg-gradient-to-r from-[#FAF0C8] via-[#D4AF37] to-[#AA7C11] opacity-90 z-5" />

            {/* Gold Lock Plate (Bottom half of the split lock plate) */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-6 bg-brass border-b border-x border-[#aa7c11] rounded-b-sm shadow-[0_1px_2px_rgba(0,0,0,0.15)] flex items-center justify-center z-25"
              style={{ transform: 'translate3d(0, 0, 1px)' }}
            >
              {/* Keyhole */}
              <div className="w-1 h-2 bg-walnut-dark rounded-full shadow-inner border border-yellow-800/10 mb-0.5" />
            </div>

            {/* Subtle base border highlights */}
            <div className="absolute inset-1 border border-[#b2936f]/10 rounded-b-[4px] pointer-events-none z-15" />
          </div>
        </div>

        {/* Cinematic Kept Message */}
        <p
          className={`mt-16 font-display italic text-[#FAF5EE]/95 text-lg sm:text-xl text-center font-light tracking-wide max-w-[280px] sm:max-w-md transition-opacity duration-500 px-4 ${
            hasOpened ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100'
          }`}
        >
          "Some memories deserve more than storage."
        </p>

        {/* CTA Open Button */}
        <button
          onClick={handleOpenSequence}
          disabled={hasOpened}
          className={`mt-8 px-8 py-3.5 border-2 border-cream/80 text-cream uppercase text-xs sm:text-sm tracking-[0.25em] font-medium font-body transition-all duration-500 rounded-sm hover:bg-cream hover:text-inkBlack hover:scale-105 active:scale-95 shadow-lg shadow-black/30 bg-transparent ${
            hasOpened ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100'
          }`}
        >
          Open the Keepsakes Box
        </button>
      </div>
    </div>
  );
}
