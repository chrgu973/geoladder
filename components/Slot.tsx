
import React from 'react';

interface SlotProps {
  onClick: () => void;
  isInteractable: boolean;
  color: 'blue' | 'red';
}

const Slot: React.FC<SlotProps> = ({ onClick, isInteractable, color }) => {
  if (!isInteractable) return <div className="w-6 shrink-0" />;

  const colorClasses = {
    blue: 'bg-sky-50 border-sky-200 text-sky-400 hover:bg-sky-400 hover:text-white hover:border-sky-500',
    red: 'bg-rose-50 border-rose-200 text-rose-400 hover:bg-rose-400 hover:text-white hover:border-rose-500',
  };

  return (
    <button
      onClick={onClick}
      className={`
        mx-1 shrink-0 w-14 h-14 flex items-center justify-center rounded-full border-4 border-dashed
        transition-all duration-200 transform hover:scale-110 hover:border-solid
        ${colorClasses[color]}
      `}
    >
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={5} d="M12 4v16m8-8H4" />
      </svg>
    </button>
  );
};

export default Slot;
