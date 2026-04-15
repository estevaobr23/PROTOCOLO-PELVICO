import React from 'react';

interface ScaleRatingProps {
  title?: string;
  minLabel?: string;
  maxLabel?: string;
  selectedValue?: string | number;
  onSelect: (value: number) => void;
}

const ScaleRating: React.FC<ScaleRatingProps> = ({ 
  title, 
  minLabel, 
  maxLabel, 
  selectedValue,
  onSelect 
}) => {
  const values = [1, 2, 3, 4, 5];

  return (
    <div className="w-full max-w-md mx-auto animate-slide-up pb-24">
      <h2 className="text-[26px] font-bold text-gray-900 mb-10 text-center leading-tight tracking-tight">
        {title}
      </h2>

      <div className="flex justify-between gap-3 mb-4">
        {values.map((val) => {
          const isSelected = selectedValue === val;
          return (
            <button
              key={val}
              onClick={() => onSelect(val)}
              className={`flex-1 aspect-square flex items-center justify-center rounded-xl text-xl font-bold transition-all duration-200 shadow-sm active:scale-95 ${
                  isSelected 
                  ? 'bg-black text-white border-2 border-black scale-105 shadow-xl'
                  : 'bg-white border-2 border-gray-100 text-gray-700 hover:border-gray-300'
              }`}
            >
              {val}
            </button>
          );
        })}
      </div>

      <div className="flex justify-between px-1 mt-4">
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest max-w-[40%] text-left">
          {minLabel}
        </span>
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest max-w-[40%] text-right">
          {maxLabel}
        </span>
      </div>
    </div>
  );
};

export default ScaleRating;