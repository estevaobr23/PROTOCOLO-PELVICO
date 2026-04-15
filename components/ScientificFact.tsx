import React from 'react';
import { ArrowRight, ShieldCheck, BookOpen } from 'lucide-react';

interface ScientificFactProps {
  onNext: () => void;
}

const ScientificFact: React.FC<ScientificFactProps> = ({ onNext }) => {
  return (
    <div className="flex-1 flex flex-col items-center animate-fade-in w-full text-white">
      
      {/* A) Badge de Topo */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/20 border border-red-500/30">
          <ShieldCheck className="w-4 h-4 text-brand-red" />
          <span className="text-xs font-bold text-brand-red tracking-wider uppercase">
            🛡️ Fato Científico
          </span>
        </div>
      </div>

      {/* B) Headline */}
      <h2 className="text-2xl font-bold text-center mb-6 leading-snug px-2">
        Exercícios Pélvicos fortalecem a base muscular, o que aumenta drasticamente o seu{' '}
        <span className="text-green-400 block mt-1">Controle Ejaculatório.</span>
      </h2>

      {/* C) Imagem do Gráfico (Edge-to-Edge) */}
      <div className="-mx-6 w-[calc(100%+3rem)] mb-8">
        <img 
          src="https://imgur.com/zeU7Zrw.png" 
          alt="Gráfico de Performance" 
          className="w-full h-auto object-cover"
        />
      </div>

      {/* D) Cards de Benefício */}
      <div className="w-full space-y-3 mb-8">
        {/* Card 1 */}
        <div className="flex items-center gap-4 p-4 bg-[#1F1E1F] rounded-xl border border-gray-800 shadow-sm">
          <div className="flex-shrink-0 w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-2xl">
            💪
          </div>
          <span className="font-medium text-gray-200">
            Aumento da rigidez imediata
          </span>
        </div>

        {/* Card 2 */}
        <div className="flex items-center gap-4 p-4 bg-[#1F1E1F] rounded-xl border border-gray-800 shadow-sm">
          <div className="flex-shrink-0 w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-2xl">
            ⏱️
          </div>
          <span className="font-medium text-gray-200">
            Até 7x mais tempo de duração
          </span>
        </div>

        {/* Card 3 */}
        <div className="flex items-center gap-4 p-4 bg-[#1F1E1F] rounded-xl border border-gray-800 shadow-sm">
          <div className="flex-shrink-0 w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-2xl">
            🧠
          </div>
          <span className="font-medium text-gray-200">
            Controle total do reflexo
          </span>
        </div>
      </div>

      {/* E) Badge de Fonte (Rodapé) */}
      <div className="mt-auto w-full">
        <div className="flex items-center justify-center gap-2 mb-6 text-gray-500 opacity-80">
            <BookOpen className="w-4 h-4" />
            <span className="text-xs font-medium">Fonte: Universidade Sapienza de Roma</span>
        </div>

        {/* Botão de Ação */}
        <button
          onClick={onNext}
          className="w-full py-5 px-6 bg-brand-red text-white text-xl font-bold rounded-2xl shadow-xl shadow-red-900/20 hover:bg-red-600 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3"
        >
          Entendi, continuar
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default ScientificFact;