import React, { useRef } from 'react';
import { memories } from '../../data/memories';

export default function EditorialGallery({ onSelectCard }) {
  const contentRef = useRef(null);

  const scrollToContent = () => {
    if (contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getKeepsake = (id) => memories.find((m) => m.id === id);

  const k1 = getKeepsake(1);
  const k2 = getKeepsake(2);
  const k3 = getKeepsake(3);
  const k4 = getKeepsake(4);
  const k5 = getKeepsake(5);
  const k6 = getKeepsake(6);
  const k7 = getKeepsake(7);
  const k8 = getKeepsake(8);
  const k9 = getKeepsake(9);
  const k10 = getKeepsake(10);

  return (
    <div className="w-full min-h-screen bg-white text-stone-900 font-sans selection:bg-stone-100 selection:text-stone-900 pb-24 overflow-y-auto">

      {/* Intro Header Section (Inspired by the OPEN TAIDE layout) */}
      <header className="max-w-[1400px] mx-auto pt-16 pb-12 px-6 sm:px-12 flex flex-col items-center border-b border-stone-200">
        <h1 className="font-body font-normal text-[9vw] sm:text-[8vw] md:text-[7vw] lg:text-[6vw] tracking-[0.25em] text-stone-900 uppercase text-center leading-none select-none">
          Open Keepsakes
        </h1>

        <div className="flex flex-col items-center mt-6 text-center">
          <p className="font-display italic text-[#7C5C3A] text-base sm:text-lg tracking-widest">
            A collection of shared moments
          </p>
          <p className="font-display text-stone-500 text-xs sm:text-sm tracking-[0.1em] mt-2 uppercase">
            June 2026
          </p>
          <button
            onClick={scrollToContent}
            className="mt-6 text-[10px] sm:text-xs tracking-[0.25em] font-semibold text-stone-700 hover:text-stone-900 border-b border-stone-400 pb-1 uppercase transition-all duration-300 active:scale-95"
          >
            Explore Exhibition ↘
          </button>
        </div>
      </header>

      {/* Main Exhibition Area */}
      <main ref={contentRef} className="max-w-[1300px] mx-auto px-6 sm:px-12 pt-16 space-y-28">

        {/* SECTION I */}
        <section className="space-y-0">

          {/* Staggered Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-12 items-start">

            {/* Keepsake 1 (Left - Horizontal) */}
            {k1 && (
              <div
                onClick={() => onSelectCard(k1)}
                className="md:col-span-5 group cursor-pointer"
              >
                <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[4/3]">
                  <img
                    src={k1.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            )}

            {/* Keepsake 2 (Center - Vertical) */}
            {k2 && (
              <div
                onClick={() => onSelectCard(k2)}
                className="md:col-span-3 group cursor-pointer md:mt-16"
              >
                <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[2/3]">
                  <img
                    src={k2.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            )}

            {/* Keepsake 3 (Right - Horizontal) */}
            {k3 && (
              <div
                onClick={() => onSelectCard(k3)}
                className="md:col-span-4 group cursor-pointer md:mt-8"
              >
                <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[4/3]">
                  <img
                    src={k3.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            )}

          </div>
        </section>

        {/* SECTION II */}
        <section className="space-y-0">

          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-12 items-start">

            {/* Keepsake 5 (Left - Tall Vertical) */}
            {k5 && (
              <div
                onClick={() => onSelectCard(k5)}
                className="md:col-span-4 group cursor-pointer"
              >
                <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[3/4]">
                  <img
                    src={k5.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            )}

            {/* Keepsake 4 & 7 Column */}
            <div className="md:col-span-8 space-y-16">

              {/* Keepsake 4 (Right - Wide Horizontal) */}
              {k4 && (
                <div
                  onClick={() => onSelectCard(k4)}
                  className="group cursor-pointer md:pl-12"
                >
                  <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[16/10]">
                    <img
                      src={k4.src}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              )}

              {/* Keepsake 7 (Right-Bottom - Horizontal) */}
              {k7 && (
                <div
                  onClick={() => onSelectCard(k7)}
                  className="group cursor-pointer max-w-xl md:ml-auto"
                >
                  <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[4/3]">
                    <img
                      src={k7.src}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              )}

            </div>

          </div>
        </section>

        {/* SECTION III */}
        <section className="space-y-0">

          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-12 items-start">

            {/* Keepsake 8 (Left - Horizontal) */}
            {k8 && (
              <div
                onClick={() => onSelectCard(k8)}
                className="md:col-span-5 group cursor-pointer md:mt-8"
              >
                <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[4/3]">
                  <img
                    src={k8.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            )}

            {/* Keepsake 6 - Highlighted Center Frame (Birthday Wish) */}
            {k6 && (
              <div
                onClick={() => onSelectCard(k6)}
                className="md:col-span-7 group cursor-pointer relative"
              >
                <div className="absolute -top-3 -right-3 z-10 bg-amber-100 border border-amber-300 text-[#7C5C3A] text-[9px] font-bold tracking-[0.15em] uppercase px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                  Special 🌟
                </div>

                <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[4/3]">
                  <img
                    src={k6.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            )}

          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-12 items-start md:mt-16">

            {/* Keepsake 9 (Left-Bottom - Square) */}
            {k9 && (
              <div
                onClick={() => onSelectCard(k9)}
                className="md:col-span-4 group cursor-pointer"
              >
                <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-square">
                  <img
                    src={k9.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            )}

            {/* Keepsake 10 (Right-Bottom - Wide Horizontal) */}
            {k10 && (
              <div
                onClick={() => onSelectCard(k10)}
                className="md:col-span-8 group cursor-pointer md:mt-8"
              >
                <div className="overflow-hidden bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-md hover:scale-[1.01] aspect-[16/9]">
                  <img
                    src={k10.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            )}

          </div>

        </section>

        {/* Elegant Closing footer */}
        <footer className="text-center pt-16 border-t border-stone-100">
          <p className="font-display italic text-stone-400 text-sm tracking-widest">
            — moments lingering in time —
          </p>
        </footer>

      </main>

    </div>
  );
}
