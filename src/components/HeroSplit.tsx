import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewType } from '../types';
import { images } from '../data';

interface Props {
  onSelect: (view: ViewType) => void;
}

export default function HeroSplit({ onSelect }: Props) {
  const [hovered, setHovered] = useState<'city' | 'village' | null>(null);

  return (
    <motion.div 
      className="flex h-screen w-full flex-col md:flex-row overflow-hidden bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* City Side */}
      <motion.div
        className="relative flex-1 cursor-pointer overflow-hidden border-b md:border-b-0 md:border-r border-white/10"
        animate={{ 
          flex: hovered === 'city' ? 2 : hovered === 'village' ? 0.5 : 1 
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        onHoverStart={() => setHovered('city')}
        onHoverEnd={() => setHovered(null)}
        onClick={() => onSelect('city')}
      >
        <motion.div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${images.cityHero})` }} 
          animate={{ scale: hovered === 'city' ? 1.05 : 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/40 transition-opacity duration-500" style={{ opacity: hovered === 'village' ? 0.8 : 0.4 }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold tracking-tighter uppercase"
            animate={{ y: hovered === 'city' ? -20 : 0 }}
            transition={{ duration: 0.4 }}
          >
            Город
          </motion.h1>
          <AnimatePresence>
            {hovered === 'city' && (
               <motion.button 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: 10 }}
                 className="mt-6 px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-black transition-colors duration-300 font-medium tracking-wide"
               >
                 Исследовать
               </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Village Side */}
      <motion.div
        className="relative flex-1 cursor-pointer overflow-hidden"
        animate={{ 
          flex: hovered === 'village' ? 2 : hovered === 'city' ? 0.5 : 1 
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        onHoverStart={() => setHovered('village')}
        onHoverEnd={() => setHovered(null)}
        onClick={() => onSelect('village')}
      >
        <motion.div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${images.villageHero})` }} 
          animate={{ scale: hovered === 'village' ? 1.05 : 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/40 transition-opacity duration-500" style={{ opacity: hovered === 'city' ? 0.8 : 0.4 }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold tracking-tighter uppercase"
            animate={{ y: hovered === 'village' ? -20 : 0 }}
            transition={{ duration: 0.4 }}
          >
            Деревня
          </motion.h1>
          <AnimatePresence>
            {hovered === 'village' && (
               <motion.button 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: 10 }}
                 className="mt-6 px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-black transition-colors duration-300 font-medium tracking-wide"
               >
                 Исследовать
               </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
