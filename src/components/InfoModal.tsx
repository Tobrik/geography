import { MarkerData } from '../types';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface Props {
  marker: MarkerData;
  onClose: () => void;
}

export default function InfoModal({ marker, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center pointer-events-none">
      {/* Backdrop */}
      <motion.div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto" 
        onClick={onClose} 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
      />
      
      {/* Modal Content */}
      <motion.div 
        className="relative w-full md:max-w-md bg-zinc-900/90 p-8 backdrop-blur-2xl border-t md:border border-white/10 text-white shadow-2xl rounded-t-3xl md:rounded-3xl pointer-events-auto"
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "100%", opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        <button 
          onClick={onClose} 
          className="absolute right-6 top-6 text-zinc-400 hover:text-white transition-colors bg-white/5 rounded-full p-2"
        >
          <X size={20} />
        </button>
        
        <div className="mb-8 pr-8">
          <span className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-2 block">Маркер {marker.id}</span>
          <h3 className="text-3xl font-bold tracking-tight">{marker.title}</h3>
        </div>
        
        <div className="space-y-6">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5">
            <h4 className="text-emerald-400 font-semibold mb-2 text-sm tracking-wide uppercase">Аргументы За</h4>
            <p className="text-zinc-300 leading-relaxed">{marker.pros}</p>
          </div>
          
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-5">
            <h4 className="text-rose-400 font-semibold mb-2 text-sm tracking-wide uppercase">Аргументы Против</h4>
            <p className="text-zinc-300 leading-relaxed">{marker.cons}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
