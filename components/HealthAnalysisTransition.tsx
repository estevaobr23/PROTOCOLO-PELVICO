import React from 'react';
import { Activity, ArrowRight, AlertTriangle } from 'lucide-react';

interface HealthAnalysisTransitionProps {
  onNext: () => void;
}

const HealthAnalysisTransition: React.FC<HealthAnalysisTransitionProps> = ({ onNext }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto animate-fade-in px-2 py-4">
      
      {/* A) Ícone de Pulsação (Animação) - Margens ajustadas para economizar espaço vertical */}
      <div className="relative mb-6 mt-2">
        <div className="absolute inset-0 bg-red-600/20 blur-3xl rounded-full animate-pulse"></div>
        <div className="relative bg-[#1F1E1F] p-6 rounded-full border border-red-500/20 shadow-2xl shadow-red-900/10">
             <Activity className="w-12 h-12 text-brand-red animate-pulse" strokeWidth={1.5} />
        </div>
      </div>

      {/* B) Headline (O Diagnóstico) */}
      <h2 className="text-xl md:text-2xl font-bold text-center text-white mb-2 leading-snug">
        Analisando seus marcadores metabólicos e níveis de estresse...
      </h2>

      {/* C) NOVO: Gráfico de Testosterona - AUMENTADO (Edge-to-Edge) */}
      {/* Margem negativa de -2rem (-8) para compensar padding do App (p-6) + Component (px-2) */}
      <div className="-mx-8 w-[calc(100%+4rem)] flex justify-center my-6">
        <img 
            src="https://i.imgur.com/ULNGpwa.png" 
            alt="Gráfico de Testosterona" 
            className="w-full h-auto object-contain"
        />
      </div>

      {/* D) Card de "Alerta" (O Gatilho Mental) */}
      <div className="w-full bg-red-900/10 border border-red-500/30 rounded-2xl p-5 mb-8 shadow-lg backdrop-blur-sm">
        <div className="flex gap-4 items-start">
             <div className="bg-red-500/10 p-2 rounded-lg shrink-0 border border-red-500/10">
                <AlertTriangle className="w-5 h-5 text-red-500" />
             </div>
             <div className="text-gray-200 text-sm md:text-base leading-relaxed text-left">
                <span className="text-white font-bold block mb-1">Atenção:</span>
                Seus níveis de energia e qualidade de sono indicam uma possível queda na produção natural de Testosterona.
             </div>
        </div>
      </div>

      {/* E) Botão de Ação */}
      <button
        onClick={onNext}
        className="w-full py-4 px-6 bg-brand-red text-white text-lg md:text-xl font-bold rounded-2xl shadow-xl shadow-red-900/20 hover:bg-red-600 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 mt-auto"
      >
        Entendi, continuar análise
        <ArrowRight className="w-6 h-6" />
      </button>

    </div>
  );
};

export default HealthAnalysisTransition;