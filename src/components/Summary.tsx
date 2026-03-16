import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

interface Props {
  onRestart: () => void;
}

export default function Summary({ onRestart }: Props) {
  const [ecologyVsInfra, setEcologyVsInfra] = useState(50);
  const [paceVsCalm, setPaceVsCalm] = useState(50);

  const getResultText = () => {
    if (ecologyVsInfra < 40 && paceVsCalm < 40) {
      return "Вам ближе размеренная жизнь ближе к природе, где экология и спокойствие важнее городской суеты. Деревня или эко-поселение — ваш идеальный выбор.";
    } else if (ecologyVsInfra > 60 && paceVsCalm > 60) {
      return "Вы — дитя мегаполиса. Развитая инфраструктура, карьерные возможности и быстрый темп жизни для вас на первом месте.";
    } else {
      return "Вы ищете баланс. Идеальным вариантом может стать пригород или небольшой зеленый городок с хорошей транспортной доступностью.";
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-zinc-950 text-white p-8 flex flex-col items-center justify-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center">
        <motion.h2 
          className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Подведение итогов
        </motion.h2>
        <motion.p 
          className="text-zinc-400 mb-16 text-center text-lg"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Определите, какие факторы для вас наиболее значимы.
        </motion.p>
        
        <motion.div 
          className="w-full space-y-16 bg-white/5 p-8 md:p-12 rounded-3xl backdrop-blur-xl border border-white/10"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {/* Slider 1 */}
          <div className="space-y-6">
            <div className="flex justify-between text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest">
              <span className={ecologyVsInfra < 50 ? "text-emerald-400" : ""}>Экология</span>
              <span className={ecologyVsInfra > 50 ? "text-indigo-400" : ""}>Инфраструктура</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={ecologyVsInfra} 
              onChange={e => setEcologyVsInfra(Number(e.target.value))} 
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white" 
            />
          </div>

          {/* Slider 2 */}
          <div className="space-y-6">
            <div className="flex justify-between text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest">
              <span className={paceVsCalm < 50 ? "text-emerald-400" : ""}>Спокойствие</span>
              <span className={paceVsCalm > 50 ? "text-indigo-400" : ""}>Ритм жизни</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={paceVsCalm} 
              onChange={e => setPaceVsCalm(Number(e.target.value))} 
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white" 
            />
          </div>
        </motion.div>

        <motion.div 
          className="mt-16 text-center max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-2xl md:text-3xl text-zinc-200 leading-relaxed font-medium">
            {getResultText()}
          </p>
        </motion.div>

        <motion.button 
          onClick={onRestart} 
          className="mt-16 flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white hover:text-black transition-all duration-300 font-semibold tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <RotateCcw size={18} />
          <span>Начать заново</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
