
import React from 'react';
import { GameState } from '../types';
import { METRICS } from '../constants';

interface HUDProps {
  state: GameState;
}

const HUD: React.FC<HUDProps> = ({ state }) => {
  const { scores, currentRound, activePlayer, metric } = state;

  return (
    <header className="w-full flex items-center justify-between px-6 sm:px-10 py-3 sm:py-4 border-b border-slate-100 bg-white/50 backdrop-blur-sm z-50">
      {/* Player 1 Badge */}
      <div className={`flex items-center gap-3 sm:gap-4 transition-all duration-300 ${activePlayer === 1 ? 'scale-110 opacity-100' : 'opacity-30 scale-95'}`}>
        <div className="bg-sky-400 text-white w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center rounded-[1rem] sm:rounded-[1.2rem] font-black text-2xl sm:text-4xl border-b-4 sm:border-b-8 border-sky-600 shadow-md sm:shadow-lg">
          {scores.p1}
        </div>
        <div className="hidden sm:block">
          <p className="text-[0.6rem] sm:text-[0.75rem] font-black text-sky-600 uppercase tracking-widest">Player 1</p>
          <div className={`h-1.5 w-full bg-sky-400 rounded-full mt-0.5 transition-all ${activePlayer === 1 ? 'opacity-100' : 'opacity-0'}`} />
        </div>
      </div>

      {/* Center Info Pill */}
      <div className="flex flex-col items-center justify-center">
        <div className="bg-sky-500 text-white px-5 sm:px-8 py-1 sm:py-2 rounded-full text-[0.6rem] sm:text-[0.75rem] font-black uppercase tracking-[0.2em] shadow-md border-b-2 sm:border-b-4 border-sky-700 mb-1 sm:mb-2">
          Round {currentRound} / 11
        </div>
        <div className="flex flex-col items-center leading-none">
          <span className="text-slate-400 font-extrabold text-[0.5rem] sm:text-[0.65rem] uppercase tracking-[0.1em] mb-0.5 sm:mb-1">Sorting by</span>
          <span className="text-amber-500 font-black text-base sm:text-2xl uppercase tracking-tighter leading-none">
            {METRICS[metric].label}
          </span>
        </div>
      </div>

      {/* Player 2 Badge */}
      <div className={`flex items-center gap-3 sm:gap-4 transition-all duration-300 ${activePlayer === 2 ? 'scale-110 opacity-100' : 'opacity-30 scale-95'}`}>
        <div className="hidden sm:block text-right">
          <p className="text-[0.6rem] sm:text-[0.75rem] font-black text-rose-600 uppercase tracking-widest">Player 2</p>
          <div className={`h-1.5 w-full bg-rose-400 rounded-full mt-0.5 transition-all ${activePlayer === 2 ? 'opacity-100' : 'opacity-0'}`} />
        </div>
        <div className="bg-rose-400 text-white w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center rounded-[1rem] sm:rounded-[1.2rem] font-black text-2xl sm:text-4xl border-b-4 sm:border-b-8 border-rose-600 shadow-md sm:shadow-lg">
          {scores.p2}
        </div>
      </div>
    </header>
  );
};

export default HUD;
