import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MemoryBox from './components/MemoryBox/MemoryBox';
import EditorialGallery from './components/EditorialGallery/EditorialGallery';
import PhotoViewer from './components/PhotoViewer/PhotoViewer';
import { memories } from './data/memories';

export default function App() {
  const [scene, setScene] = useState('landing'); // 'landing' | 'opening' | 'gallery'
  const [selectedMemory, setSelectedMemory] = useState(null);
  
  const handleOpenStart = () => {
    setScene('opening');
  };

  const handleOpenComplete = () => {
    setScene('gallery');
  };

  const handleSelectCard = (memory) => {
    setSelectedMemory(memory);
  };

  const handleCloseViewer = () => {
    setSelectedMemory(null);
  };

  const handleNextMemory = () => {
    if (!selectedMemory) return;
    const currentIndex = memories.findIndex(m => m.id === selectedMemory.id);
    const nextIndex = (currentIndex + 1) % memories.length;
    setSelectedMemory(memories[nextIndex]);
  };

  const handlePrevMemory = () => {
    if (!selectedMemory) return;
    const currentIndex = memories.findIndex(m => m.id === selectedMemory.id);
    const prevIndex = (currentIndex - 1 + memories.length) % memories.length;
    setSelectedMemory(memories[prevIndex]);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5EE] text-inkBlack overflow-x-hidden font-body">
      
      {/* Dynamic Background Shader for the entire experience */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#C9A84C_1px,transparent_1px)] [background-size:16px_16px] z-0" />

      {/* Main Scene Transitions */}
      <AnimatePresence mode="wait">
        {(scene === 'landing' || scene === 'opening') && (
          <motion.div
            key="landing-scene"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-10"
          >
            <MemoryBox
              onOpenStart={handleOpenStart}
              onComplete={handleOpenComplete}
            />
          </motion.div>
        )}

        {scene === 'gallery' && (
          <motion.div
            key="gallery-scene"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 w-full min-h-screen"
          >
            <EditorialGallery onSelectCard={handleSelectCard} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Photo Lightbox */}
      <AnimatePresence>
        {selectedMemory && (
          <PhotoViewer
            memory={selectedMemory}
            onClose={handleCloseViewer}
            onPrev={handlePrevMemory}
            onNext={handleNextMemory}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
