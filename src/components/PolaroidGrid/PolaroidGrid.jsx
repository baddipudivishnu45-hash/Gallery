import React from 'react';
import PolaroidCard from '../PolaroidCard/PolaroidCard';
import { memories } from '../../data/memories';

export default function PolaroidGrid({ onSelectCard }) {
  return (
    <div className="w-full min-h-screen bg-[#FAF5EE] py-16 sm:py-24 px-4 sm:px-8 md:px-16 overflow-y-auto select-none relative">
      
      {/* Background paper texture/overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-cover mix-blend-multiply" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
      }} />

      {/* Grid container with custom scattered spacing */}
      <div className="max-w-[1400px] mx-auto">
        {/* Soft elegant subtitle for the gallery */}
        <div className="text-center mb-16 sm:mb-24">
          <h2 className="font-display italic text-2xl sm:text-3xl text-warmBrown/90 tracking-wide">
            Rakshi's Keepsakes
          </h2>
          <div className="w-16 h-[1px] bg-warmBrown/30 mx-auto mt-4" />
        </div>

        {/* Scattered CSS grid layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-16 gap-x-8 sm:gap-x-12 px-2 sm:px-6">
          {memories.map((memory, index) => (
            <PolaroidCard 
              key={memory.id} 
              memory={memory} 
              index={index} 
              onClick={onSelectCard}
            />
          ))}
        </div>

        {/* Subtle, emotional closing text */}
        <div className="text-center mt-28 mb-8">
          <p className="font-display italic text-[#7C5C3A]/70 text-sm sm:text-base tracking-widest font-light">
            — Some moments linger in the dust of time —
          </p>
        </div>
      </div>
    </div>
  );
}
