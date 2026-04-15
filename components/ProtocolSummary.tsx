import React from 'react';
import { Clock, Crosshair, Calendar, ArrowRight } from 'lucide-react';

interface ProtocolSummaryProps {
  onNext: () => void;
}

const ProtocolSummary: React.FC<ProtocolSummaryProps> = ({ onNext }) => {
  return (
    <div className="flex-1 flex flex-col items-center w-full animate-fade-in text-white pb-6">
      
      {/* A) Headline (Título Forte) */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 leading-tight px-2">
        Sua <span className="text-green-400">Rotina de Ativação Neuro-Muscular</span> foi gerada com sucesso.
      </h2>

      {/* B) Sub-headline (O Gancho da Praticidade) */}
      <p className="text-gray-400 text-center text-sm md:text-base mb-8 max-w-xs md:max-w-md leading-relaxed">
        Protocolo 100% discreto. Você executa os micro-movimentos (veja abaixo) sentado ou deitado, sem ninguém perceber.
      </p>

      {/* C) A IMAGEM HERÓI (O GIF do Alvo) */}
      <div className="w-full flex justify-center mb-8 relative">
         {/* Glow effect background */}
         <div className="absolute inset-0 bg-green-500/5 blur-3xl rounded-full transform scale-75"></div>
         
         <img
            src="https://i.postimg.cc/2SGcZXy2/exercicio-demostracao.gif"
            alt="Demonstração da Ativação Pélvica"
            className="relative z-10 h-64 md:h-72 object-contain mx-auto drop-shadow-2xl"
         />
      </div>

      {/* D) O "GRID TÁTICO" */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-md mb-8 px-1">
        
        {/* Bloco 1: Tempo */}
        <div className="flex flex-col items-center justify-start text-center p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm shadow-lg">
           <div className="mb-2 p-2 bg-[#131213] rounded-full border border-gray-800">
             <Clock className="w-5 h-5 text-brand-red" />
           </div>
           <span className="text-xs text-gray-400 leading-tight">
             Apenas<br/>
             <strong className="text-white text-sm md:text-base block mt-1">12 Min/Dia</strong>
           </span>
        </div>

        {/* Bloco 2: Foco */}
        <div className="flex flex-col items-center justify-start text-center p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm shadow-lg">
           <div className="mb-2 p-2 bg-[#131213] rounded-full border border-gray-800">
             <Crosshair className="w-5 h-5 text-green-400" />
           </div>
           <span className="text-xs text-gray-400 leading-tight">
             Foco na<br/>
             <strong className="text-white text-sm md:text-base block mt-1">Raiz</strong>
           </span>
        </div>

        {/* Bloco 3: Ciclo */}
        <div className="flex flex-col items-center justify-start text-center p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm shadow-lg">
           <div className="mb-2 p-2 bg-[#131213] rounded-full border border-gray-800">
             <Calendar className="w-5 h-5 text-brand-red" />
           </div>
           <span className="text-xs text-gray-400 leading-tight">
             Ciclo de<br/>
             <strong className="text-white text-sm md:text-base block mt-1">4 Semanas</strong>
           </span>
        </div>

      </div>

      {/* E) Botão de Ação (CTA Final) */}
      <div className="w-full mt-auto">
        <button
            onClick={onNext}
            className="w-full py-4 px-6 bg-brand-red text-white text-lg md:text-xl font-bold rounded-2xl shadow-xl shadow-red-900/30 hover:bg-red-600 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3"
        >
            Acessar Meu Protocolo
            <ArrowRight className="w-6 h-6" />
        </button>
      </div>

    </div>
  );
};

export default ProtocolSummary;