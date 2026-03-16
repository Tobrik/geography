import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { MarkerData } from '../types';
import { cityMarkers, villageMarkers, images } from '../data';
import MapMarker from './MapMarker';
import InfoModal from './InfoModal';

interface Props {
  type: 'city' | 'village';
  onBack: () => void;
  onComplete: () => void;
}

export default function InteractiveMap({ type, onBack, onComplete }: Props) {
  const markers = type === 'city' ? cityMarkers : villageMarkers;
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);

  return (
    <motion.div 
      className="relative h-screen w-full overflow-hidden bg-zinc-950"
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Top Navigation */}
      <div className="absolute top-0 left-0 right-0 z-30 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <button 
          onClick={onBack} 
          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
        >
          <ArrowLeft size={18} />
          <span className="font-medium">Назад</span>
        </button>
        <h2 className="text-white font-bold tracking-widest uppercase text-sm hidden md:block">
          {type === 'city' ? 'Карта Города' : 'Карта Деревни'}
        </h2>
        <div className="w-24 hidden md:block" /> {/* Spacer */}
      </div>

      {/* Map Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60" 
        style={{ backgroundImage: `url(${type === 'city' ? images.cityMap : images.villageMap})` }} 
      />
      
      {/* Markers */}
      <div className="absolute inset-0 max-w-7xl mx-auto">
        {markers.map(m => (
          <MapMarker 
            key={m.id} 
            marker={m} 
            isActive={selectedMarker?.id === m.id}
            onClick={() => setSelectedMarker(m)} 
          />
        ))}
      </div>

      {/* Info Modal */}
      <AnimatePresence>
        {selectedMarker && (
          <InfoModal marker={selectedMarker} onClose={() => setSelectedMarker(null)} />
        )}
      </AnimatePresence>
      
      {/* Bottom Action */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-8 flex justify-center bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
        <button 
          onClick={onComplete} 
          className="pointer-events-auto flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 hover:scale-105 transition-all duration-300 shadow-xl"
        >
          <span>Сделать выбор</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}
