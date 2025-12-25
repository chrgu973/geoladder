
import React from 'react';
import { Country, MetricType } from '../types';
import { METRICS } from '../constants';

interface CardProps {
  country: Country;
  metric: MetricType;
  color: 'blue' | 'red' | 'green';
  isSmall?: boolean;
  showValue?: boolean;
  isWrong?: boolean;
}

const Card: React.FC<CardProps> = ({ country, metric, color, isSmall = false, showValue = true, isWrong = false }) => {
  const colorClasses = {
    blue: 'bg-sky-400 border-sky-600',
    red: 'bg-rose-400 border-rose-600',
    green: 'bg-emerald-400 border-emerald-600',
  };

  const formatValue = (val: number) => {
    return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  return (
    <div className={`
      relative shrink-0 flex flex-col items-center justify-between p-4 rounded-[1.8rem] border-b-[6px]
      ${isWrong ? 'bg-slate-900 border-slate-950 translate-y-6 z-30 scale-105 shadow-2xl' : `${colorClasses[color]} z-10 shadow-lg`} text-white
      ${isSmall ? 'w-36 h-48' : 'w-48 h-64'}
      transition-all duration-300
    `}>
      <div className="w-full text-center">
        <h3 className={`font-black leading-tight mb-1 line-clamp-2 ${isSmall ? 'text-sm' : 'text-lg'}`}>
          {country.name}
        </h3>
        <div className="h-1 w-6 bg-white/20 rounded-full mx-auto" />
      </div>

      <div className="w-full flex flex-col items-center">
        <p className={`font-black opacity-60 uppercase tracking-widest text-center ${isSmall ? 'text-[0.55rem]' : 'text-[0.65rem]'}`}>
          {METRICS[metric].label}
        </p>
        <p className={`font-black tracking-tight text-center break-words w-full leading-tight ${isSmall ? 'text-base' : 'text-xl'}`}>
          {showValue ? formatValue(country[metric]) : '???'}
          <span className={`font-bold ml-1 ${isSmall ? 'text-[0.6rem]' : 'text-xs'}`}>
            {showValue && METRICS[metric].unit}
          </span>
        </p>
      </div>

      <div className={`font-black opacity-30 tracking-widest ${isSmall ? 'text-[0.6rem]' : 'text-xs'}`}>
        {country.alpha3Code}
      </div>
      
      {isWrong && (
        <div className="absolute -top-4 -right-4 bg-white text-rose-500 rounded-full p-2 shadow-xl border-4 border-rose-500">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      )}
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none rounded-[1.8rem] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }} />
      </div>
    </div>
  );
};

export default Card;
