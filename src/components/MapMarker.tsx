import { MarkerData } from '../types';

interface Props {
  marker: MarkerData;
  onClick: () => void;
  isActive: boolean;
}

export default function MapMarker({ marker, onClick, isActive }: Props) {
  return (
    <div 
      className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10" 
      style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
    >
      <button 
        onClick={onClick} 
        className={`relative flex h-12 w-12 items-center justify-center rounded-full shadow-2xl transition-all duration-300 ${isActive ? 'bg-indigo-500 text-white scale-110' : 'bg-white/90 text-black hover:bg-white hover:scale-105 backdrop-blur-sm'}`}
      >
        {!isActive && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-40"></span>
        )}
        <span className="relative font-bold text-lg">{marker.id}</span>
      </button>
    </div>
  );
}
