import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ViewType } from './types';
import HeroSplit from './components/HeroSplit';
import InteractiveMap from './components/InteractiveMap';
import Summary from './components/Summary';

export default function App() {
  const [view, setView] = useState<ViewType>('hero');

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-50 font-sans selection:bg-white/30">
      <AnimatePresence mode="wait">
        {view === 'hero' && (
          <HeroSplit key="hero" onSelect={setView} />
        )}
        {(view === 'city' || view === 'village') && (
          <InteractiveMap 
            key="map" 
            type={view} 
            onBack={() => setView('hero')} 
            onComplete={() => setView('summary')} 
          />
        )}
        {view === 'summary' && (
          <Summary key="summary" onRestart={() => setView('hero')} />
        )}
      </AnimatePresence>
    </div>
  );
}
