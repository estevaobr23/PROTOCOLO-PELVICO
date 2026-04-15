import React from 'react';
import { Option } from '../types';
import { Check } from 'lucide-react';

interface SingleChoiceProps {
  title?: string;
  subtitle?: string;
  options?: Option[];
  selectedValue?: string | number;
  onSelect: (value: string) => void;
  header?: React.ReactNode;
  variant?: 'list' | 'grid';
}

const SingleChoice: React.FC<SingleChoiceProps> = ({ 
  title, 
  subtitle, 
  options, 
  selectedValue,
  onSelect,
  header,
  variant = 'list'
}) => {
  const isGrid = variant === 'grid';

  return (
    <div className="w-full max-w-md mx-auto animate-fade-in pb-24">
      {header}
      
      <h2 className="text-[26px] font-bold mb-3 text-center leading-tight tracking-tight text-gray-900">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-500 text-center mb-8 text-base font-normal leading-relaxed">
          {subtitle}
        </p>
      )}

      <div className={`mt-4 ${isGrid ? 'grid grid-cols-2 gap-3' : 'space-y-3'}`}>
        {options?.map((option) => {
          const isSelected = selectedValue === option.value;
          
          return (
            <button
              key={option.value}
              onClick={() => onSelect(option.value)}
              className={`group w-full rounded-xl border transition-all duration-200 active:scale-[0.98] ${
                isGrid 
                  ? 'flex items-center justify-center p-4 text-center h-16' 
                  : 'flex items-center justify-between p-5 text-left'
              } ${
                isSelected
                  ? 'bg-black border-black shadow-lg'
                  : 'bg-gray-50 border-transparent hover:bg-gray-100 hover:border-gray-200'
              }`}
            >
              {/* Content Logic based on Grid/List */}
              {isGrid ? (
                // Grid Content (Centered, Minimal)
                <span 
                    className={`text-lg font-bold transition-colors duration-200 ${
                    isSelected ? 'text-white' : 'text-gray-900'
                    }`}
                >
                    {option.label}
                </span>
              ) : (
                // List Content (Left Aligned with Check icon)
                <>
                  <div className="flex flex-col items-start text-left">
                    <span 
                        className={`text-lg font-medium transition-colors duration-200 ${
                        isSelected ? 'text-white' : 'text-gray-900'
                        }`}
                    >
                        {option.label}
                    </span>
                    {option.description && (
                        <span className={`text-sm mt-1 font-light ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                            {option.description}
                        </span>
                    )}
                  </div>
                  
                  <div className="flex-shrink-0 ml-4">
                    {isSelected ? (
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center transition-all duration-200">
                        <Check className="w-4 h-4 text-black" strokeWidth={3} />
                    </div>
                    ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-gray-400 transition-colors duration-200" />
                    )}
                  </div>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SingleChoice;