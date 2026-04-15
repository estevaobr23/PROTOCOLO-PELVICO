import React from 'react';
import { ArrowLeft, ArrowRight, Award } from 'lucide-react';

interface WallOfFameProps {
  onNext: () => void;
  onBack: () => void;
}

const WallOfFame: React.FC<WallOfFameProps> = ({ onNext, onBack }) => {
  return (
    <div className="flex-1 flex flex-col items-center w-full animate-fade-in bg-white pb-6">
      
      {/* A) Headline */}
      <div className="w-full max-w-md px-2 mt-4 mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 text-center leading-snug">
          Parabéns por se juntar aos milhões de homens priorizando a potência sexual.
        </h1>
      </div>

      {/* B) O VÍDEO GRID - Clean & No-Loop */}
      <div className="w-full max-w-md my-4 px-2">
        <div className="rounded-2xl overflow-hidden">
          <video
            src="https://i.imgur.com/BW3mgCl.mp4"
            autoPlay
            muted
            playsInline
            className="w-full h-auto object-cover aspect-video"
          />
        </div>
      </div>

      {/* C) Badge de Autoridade */}
      <div className="flex flex-col items-center justify-center text-center space-y-2 mt-6 mb-8">
        <div className="text-yellow-500 mb-1 relative">
            <Award className="w-14 h-14" strokeWidth={1.5} />
        </div>
        <div className="flex flex-col leading-none">
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Aprovado por mais de</span>
            <span className="text-4xl font-extrabold text-gray-900 tracking-tight">4.000.000</span>
            <span className="text-xs text-gray-400 font-medium mt-1">de homens no mundo todo</span>
        </div>
      </div>

      {/* D) Botões de Navegação */}
      <div className="flex gap-4 w-full max-w-md px-4 mt-auto">
        <button
            onClick={onBack}
            className="w-1/3 py-4 rounded-xl text-gray-500 font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 border border-gray-200"
        >
            <ArrowLeft className="w-5 h-5" />
            Voltar
        </button>
        <button
            onClick={onNext}
            className="w-2/3 py-4 bg-brand-red text-white font-bold rounded-xl shadow-xl shadow-red-900/20 hover:bg-red-700 transition-transform active:scale-95 flex items-center justify-center gap-2"
        >
            Continuar
            <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default WallOfFame;