
import React, { useState, useCallback, useRef } from 'react';
import { Country, MetricType, GameState, TimelineCard } from './types';
import { COUNTRIES_DATA, METRICS } from './constants';
import Card from './components/Card';
import Timeline from './components/Timeline';
import HUD from './components/HUD';

const MAX_ROUNDS = 11;

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    scores: { p1: 0, p2: 0 },
    currentRound: 0,
    activePlayer: 1,
    roundStarter: 1,
    timeline: [],
    currentCountry: null,
    metric: 'population',
    status: 'intro',
    winner: null,
  });

  const availablePoolRef = useRef<Country[]>([]);

  const startRound = useCallback((roundNum: number, starter: 1 | 2) => {
    const metrics: MetricType[] = ['population', 'area', 'max_elevation'];
    const chosenMetric = metrics[Math.floor(Math.random() * metrics.length)];
    availablePoolRef.current = [...COUNTRIES_DATA].sort(() => Math.random() - 0.5);
    const startCountry = availablePoolRef.current.pop()!;
    const nextToPlace = availablePoolRef.current.pop()!;

    setState(prev => ({
      ...prev,
      currentRound: roundNum,
      activePlayer: starter,
      timeline: [{ ...startCountry, placedBy: 0 }],
      currentCountry: nextToPlace,
      metric: chosenMetric,
      status: 'playing',
      winner: null
    }));
  }, []);

  const handleStartGame = () => {
    const starter = Math.random() > 0.5 ? 1 : 2;
    setState(prev => ({
      ...prev,
      scores: { p1: 0, p2: 0 },
      roundStarter: starter,
    }));
    startRound(1, starter);
  };

  const handlePlacement = (index: number) => {
    if (state.status !== 'playing' || !state.currentCountry) return;

    const newTimeline = [...state.timeline];
    const newCard: TimelineCard = { ...state.currentCountry, placedBy: state.activePlayer };
    newTimeline.splice(index, 0, newCard);

    const values = newTimeline.map(c => c[state.metric]);
    const isValid = values.every((v, i) => i === 0 || v >= values[i - 1]);

    if (isValid) {
      const nextCountry = availablePoolRef.current.pop() || null;
      if (!nextCountry) {
        endRound(state.activePlayer === 1 ? 1 : 2);
        return;
      }
      setState(prev => ({
        ...prev,
        timeline: newTimeline,
        currentCountry: nextCountry,
        activePlayer: prev.activePlayer === 1 ? 2 : 1
      }));
    } else {
      const roundWinner = state.activePlayer === 1 ? 2 : 1;
      const wrongTimeline = [...state.timeline];
      const wrongCard: TimelineCard = { ...state.currentCountry, placedBy: state.activePlayer, isWrong: true };
      wrongTimeline.splice(index, 0, wrongCard);
      
      setState(prev => ({
        ...prev,
        status: 'wrong_move',
        timeline: wrongTimeline
      }));

      setTimeout(() => {
        endRound(roundWinner);
      }, 3000);
    }
  };

  const endRound = (winner: 1 | 2) => {
    setState(prev => {
      const newScores = {
        p1: winner === 1 ? prev.scores.p1 + 1 : prev.scores.p1,
        p2: winner === 2 ? prev.scores.p2 + 1 : prev.scores.p2,
      };

      if (prev.currentRound >= MAX_ROUNDS) {
        let matchWinner: 1 | 2 | 'draw' = 'draw';
        if (newScores.p1 > newScores.p2) matchWinner = 1;
        if (newScores.p2 > newScores.p1) matchWinner = 2;
        return { ...prev, scores: newScores, status: 'match_over', winner: matchWinner };
      }
      return { ...prev, scores: newScores, status: 'round_over', winner: winner };
    });
  };

  const nextRound = () => {
    const nextStarter = state.roundStarter === 1 ? 2 : 1;
    setState(prev => ({ ...prev, roundStarter: nextStarter }));
    startRound(state.currentRound + 1, nextStarter);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden select-none flex flex-col">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 opacity-20 pointer-events-none">
        <svg className="w-20 h-20" fill="#3b82f6" viewBox="0 0 24 24"><path d="M17.5,19c0,0.83-0.67,1.5-1.5,1.5H8c-0.83,0-1.5-0.67-1.5-1.5s0.67-1.5,1.5-1.5h8C16.83,17.5,17.5,18.17,17.5,19z M9,13 c0,0.55,0.45,1,1,1h4c0.55,0,1-0.45,1-1s-0.45-1-1-1h-4C9.45,12,9,12.45,9,13z M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10 S17.52,2,12,2z M12,20c-4.41,0-8-3.59-8-8s3.59-8,8-8s8,3.59,8,8S16.41,20,12,20z"/></svg>
      </div>
      <div className="absolute bottom-10 right-10 opacity-20 pointer-events-none rotate-12">
        <svg className="w-24 h-24" fill="#3b82f6" viewBox="0 0 24 24"><path d="M20.5,3l-0.16,0.03L15,5.1L9,3L3.36,4.9C3.15,4.97,3,5.15,3,5.38V20.5c0,0.28,0.22,0.5,0.5,0.5l0.16-0.03L9,18.9l6,2.1 l5.64-1.9c0.21-0.07,0.36-0.25,0.36-0.48V3.5C21,3.22,20.78,3,20.5,3z M15,19l-6-2.11V5l6,2.11V19z"/></svg>
      </div>

      {state.status === 'intro' ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center z-10">
          <div className="mb-10">
            <h1 className="text-8xl font-black text-white text-outline tracking-tight mb-4 drop-shadow-[0_4px_0_rgba(59,130,246,1)]">
              GEOLADDER
            </h1>
            <div className="inline-block bg-white border-2 border-sky-400 rounded-full px-6 py-2 shadow-md">
              <span className="text-sky-500 font-black text-sm uppercase tracking-widest">Global Timeline Challenge</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6 max-w-2xl w-full mb-12">
            <div className="bg-sky-400 p-8 rounded-[2rem] border-b-8 border-sky-600 shadow-xl text-white transform hover:scale-105 transition-transform cursor-default">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                 <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              </div>
              <h3 className="font-black text-3xl mb-1">Player 1</h3>
              <p className="font-bold opacity-80 uppercase tracking-widest text-sm">Blue Team</p>
            </div>
            <div className="bg-rose-400 p-8 rounded-[2rem] border-b-8 border-rose-600 shadow-xl text-white transform hover:scale-105 transition-transform cursor-default">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                 <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              </div>
              <h3 className="font-black text-3xl mb-1">Player 2</h3>
              <p className="font-bold opacity-80 uppercase tracking-widest text-sm">Red Team</p>
            </div>
          </div>

          <button 
            onClick={handleStartGame}
            className="group bg-emerald-500 hover:bg-emerald-400 text-white font-black text-4xl px-16 py-8 rounded-[2.5rem] border-b-[12px] border-emerald-700 active:translate-y-2 active:border-b-4 transition-all shadow-2xl"
          >
            START MATCH
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col p-6 overflow-hidden">
          <div className="flex-1 bg-white rounded-[3rem] shadow-2xl flex flex-col overflow-hidden relative border-4 border-white/50">
            <HUD state={state} />
            
            <main className="flex-1 flex flex-col justify-between py-6">
              <div className="flex-1 flex flex-col justify-center">
                <div className="w-full px-12 mb-4 flex items-center gap-6">
                  <div className="bg-slate-100 border-2 border-slate-200 text-slate-500 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                    LOWER
                  </div>
                  <div className="flex-1 h-1 bg-slate-100 relative rounded-full">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1">
                      <svg className="w-6 h-6 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="bg-slate-100 border-2 border-slate-200 text-slate-500 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                    HIGHER
                  </div>
                </div>

                <Timeline 
                  cards={state.timeline} 
                  metric={state.metric} 
                  onPlace={handlePlacement} 
                  isInteractable={state.status === 'playing'}
                  activePlayerColor={state.activePlayer === 1 ? 'blue' : 'red'}
                />
              </div>

              {(state.status === 'playing' || state.status === 'wrong_move') && state.currentCountry && (
                <div className="flex flex-col items-center mb-4">
                  <div className={`p-4 rounded-[2.5rem] border-4 ${state.activePlayer === 1 ? 'border-sky-400 bg-sky-50' : 'border-rose-400 bg-rose-50'} geo-card-shadow`}>
                    <p className="text-center font-black text-slate-400 text-[0.7rem] mb-2 uppercase tracking-widest">
                      {state.status === 'wrong_move' ? 'WRONG PLACEMENT!' : 'PLACE THIS COUNTRY'}
                    </p>
                    <Card 
                      country={state.currentCountry} 
                      metric={state.metric} 
                      color={state.activePlayer === 1 ? 'blue' : 'red'} 
                      isSmall={false}
                      showValue={state.status === 'wrong_move'}
                      isWrong={state.status === 'wrong_move'}
                    />
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      )}

      {/* Result Overlays */}
      {(state.status === 'round_over' || state.status === 'match_over') && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] p-12 max-w-lg w-full text-center border-b-[12px] border-slate-200 shadow-2xl transform transition-all">
            {state.status === 'round_over' ? (
              <>
                <div className={`w-28 h-28 mx-auto mb-6 rounded-[2rem] flex items-center justify-center border-b-8 ${state.winner === 1 ? 'bg-sky-400 border-sky-600' : 'bg-rose-400 border-rose-600'}`}>
                  <span className="text-white text-6xl font-black">P{state.winner}</span>
                </div>
                <h2 className="text-5xl font-black text-slate-800 mb-2">Point Secured!</h2>
                <p className="text-lg font-bold text-slate-400 mb-10 uppercase tracking-widest">Well played, Player {state.winner}!</p>
                <button 
                  onClick={nextRound}
                  className="bg-amber-400 hover:bg-amber-300 text-white font-black text-3xl w-full py-6 rounded-3xl border-b-[10px] border-amber-600 active:translate-y-2 active:border-b-4 transition-all"
                >
                  NEXT ROUND
                </button>
              </>
            ) : (
              <>
                <div className="mb-6">
                   <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Final Standings</p>
                   <div className="flex justify-center items-center gap-6 text-6xl font-black">
                     <span className="text-sky-500">{state.scores.p1}</span>
                     <span className="text-slate-200">-</span>
                     <span className="text-rose-500">{state.scores.p2}</span>
                   </div>
                </div>
                <h2 className="text-6xl font-black text-slate-800 mb-2 leading-tight">
                  {state.winner === 'draw' ? "EPIC DRAW!" : `PLAYER ${state.winner}\nVICTORY!`}
                </h2>
                <button 
                  onClick={handleStartGame}
                  className="mt-10 bg-sky-500 hover:bg-sky-400 text-white font-black text-3xl w-full py-6 rounded-3xl border-b-[10px] border-sky-700 active:translate-y-2 active:border-b-4 transition-all"
                >
                  NEW MATCH
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
