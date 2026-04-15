import React from 'react';
import { ArrowRight } from 'lucide-react';

interface InfoScreenProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  image?: string;
  buttonText?: string;
  onNext: () => void;
  isDarkMode?: boolean;
  fullWidthImage?: boolean;
}

const InfoScreen: React.FC<InfoScreenProps> = ({ 
  title, 
  description, 
  image, 
  buttonText = "Continuar", 
  onNext,
  isDarkMode = false,
  fullWidthImage = false
}) => {
  const textColor = isDarkMode ? 'text-white' : 'text-gray-900';
  const descColor = isDarkMode ? 'text-gray-300' : 'text-gray-600';

  return (
    <div className="flex-1 flex flex-col items-center animate-fade-in w-full">
        {image && (
          <div className={`mb-8 relative ${fullWidthImage ? '-mx-6 w-[calc(100%+3rem)]' : 'w-full max-w-xs mx-auto'}`}>
            <div className={`relative ${fullWidthImage ? '' : `rounded-2xl overflow-hidden shadow-2xl ${isDarkMode ? 'border border-gray-800' : ''}`}`}>
               <img src={image} alt="Illustration" className="w-full h-auto object-cover" />
            </div>
          </div>
        )}

        <div className="text-center mb-8 px-2">
            <h2 className={`text-3xl font-bold mb-5 ${textColor} leading-tight tracking-tight`}>
            {title}
            </h2>
            
            <div className={`text-lg leading-relaxed ${descColor}`}>
            {description}
            </div>
        </div>

      <div className="w-full mt-auto">
        <button
          onClick={onNext}
          className="w-full py-5 px-6 bg-brand-red text-white text-xl font-bold rounded-2xl shadow-xl shadow-red-900/20 hover:bg-red-600 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3"
        >
          {buttonText}
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default InfoScreen;