import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Loader2, Check } from 'lucide-react';

interface LoadingAnalysisProps {
  onComplete: () => void;
}

const STEPS = [
  {
    title: "Personalizando exercícios para o Músculo PC...",
    image: "https://i.imgur.com/0N53DTC.png",
  },
  {
    title: "Calculando estratégia de Testosterona Natural...",
    image: "https://i.imgur.com/a471bvy.png",
  },
  {
    title: "Ajustando cronograma para 12 minutos diários...",
    image: "https://i.imgur.com/6QKCL4f.png",
  },
  {
    title: "Gerando credenciais da Área de Membros...",
    image: "https://i.imgur.com/l3gE2Aj.png",
  }
];

const ITEM_DURATION = 5000; // 5 seconds per item (Total 20s)

const LoadingAnalysis: React.FC<LoadingAnalysisProps> = ({ onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const totalSteps = STEPS.length;
      
      const calculatedStep = Math.floor(elapsed / ITEM_DURATION);
      
      if (calculatedStep >= totalSteps) {
        clearInterval(interval);
        setCurrentStepIndex(totalSteps);
        
        // Trigger Success Overlay
        setShowOverlay(true);
        setTimeout(onComplete, 2500); // Wait 2.5s before redirection
        return;
      }

      setCurrentStepIndex(calculatedStep);

      const stepProgress = Math.min(100, ((elapsed % ITEM_DURATION) / ITEM_DURATION) * 100);
      setProgress(stepProgress);
      
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto font-sans text-gray-900">
      
      {/* HEADER - Agora parte do fluxo (não fixo) */}
      <div className="p-6 bg-white border-b border-gray-100 shadow-sm text-center relative z-20">
        <h2 className="text-xl md:text-2xl font-bold mb-2 text-gray-900 leading-tight">
          Finalizando seu Protocolo Personalizado...
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
          Nosso sistema está compilando as 4 etapas do seu plano exclusivo. Por favor, aguarde.
        </p>
      </div>

      {/* LISTA DINÂMICA */}
      <div className="p-4 md:p-6 flex flex-col items-center justify-start pt-6 pb-20">
        <div className="w-full max-w-md space-y-6">
          {STEPS.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isActive = index === currentStepIndex;
            const isPending = index > currentStepIndex;

            return (
              <div 
                key={index} 
                className={`transition-all duration-700 ease-in-out flex flex-col ${
                  isPending ? 'opacity-40 grayscale' : 'opacity-100 grayscale-0'
                }`}
              >
                <div className="flex items-center gap-3 md:gap-4 mb-2">
                  <div className="shrink-0 transition-transform duration-300">
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600 animate-bounce" />
                    ) : isActive ? (
                      <Loader2 className="w-6 h-6 text-brand-red animate-spin" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-300" />
                    )}
                  </div>
                  <span className={`font-medium text-lg leading-tight transition-colors duration-300 ${
                    isCompleted ? 'text-green-600' : isActive ? 'text-gray-900 font-bold' : 'text-gray-400'
                  }`}>
                    {step.title} {isCompleted && <span className="text-sm font-bold ml-1 opacity-80 text-green-600">(Concluído)</span>}
                  </span>
                </div>

                <div className={`
                    overflow-hidden transition-all duration-700 ease-in-out pl-0
                    ${isActive ? 'max-h-[1200px] opacity-100 mt-2 pb-6' : 'max-h-0 opacity-0'}
                `}>
                  <div className="w-full flex justify-center mb-4">
                    <img 
                      src={step.image} 
                      alt="Processando..." 
                      className="w-auto h-auto max-h-[55vh] md:max-h-[600px] object-contain mx-auto transition-transform duration-700 hover:scale-105" 
                    />
                  </div>
                  
                  <div className="flex items-center gap-3 px-2 max-w-sm mx-auto">
                     <span className="text-xs text-brand-red font-bold animate-pulse whitespace-nowrap tracking-wider">PROCESSANDO</span>
                     <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                        className="h-full bg-brand-red transition-all duration-75 ease-linear shadow-[0_0_10px_rgba(225,29,72,0.4)]"
                        style={{ width: `${progress}%` }}
                        />
                     </div>
                     <span className="text-xs text-gray-400 font-mono w-8 text-right">{Math.round(progress)}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* OVERLAY DE SUCESSO (Condicional) */}
      {showOverlay && (
        <div className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center animate-fade-in">
           <div className="bg-green-100 p-6 rounded-full mb-6 animate-[bounce_1s_infinite]">
              <Check className="w-16 h-16 text-green-600" strokeWidth={4} />
           </div>
           <h2 className="text-3xl font-extrabold text-gray-900 animate-slide-up">
              Seu plano está pronto!
           </h2>
        </div>
      )}
    </div>
  );
};

export default LoadingAnalysis;