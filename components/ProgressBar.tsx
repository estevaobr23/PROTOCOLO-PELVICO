import React from 'react';
import { Check } from 'lucide-react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  isDarkMode?: boolean;
  bgColor?: string; // Optional prop to match the page background exactly
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps, isDarkMode, bgColor }) => {
  // CÁLCULO DE PROGRESSO (GRANULAR)
  // Progress = (Current Step / Total Steps) * 100
  const progressPercentage = totalSteps > 0 
    ? Math.min(100, Math.max(0, (currentStep / totalSteps) * 100)) 
    : 0;

  // Visual milestones (nodes) - 4 points distributed
  const nodes = [0, 1, 2, 3]; 

  return (
    // Removemos a cor de fundo explícita daqui e deixamos transparente para herdar do App,
    // a menos que queiramos forçar, mas transparência é mais seguro para os backgrounds customizados.
    <div className={`w-full py-6 px-6 transition-colors duration-500 z-40 bg-transparent`}>
      {/* Container "Relative" que define o contexto de empilhamento */}
      <div className="relative w-full max-w-[280px] mx-auto h-8 flex flex-col justify-center">
        
        {/* CAMADA 1 (Fundo/Trilha): Linha Cinza Claro */}
        <div 
          className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[3px] rounded-full ${
            isDarkMode ? 'bg-gray-800' : 'bg-gray-200'
          }`} 
        />
        
        {/* CAMADA 2 (A Barra de Progresso Viva): Linha Colorida */}
        <div 
          className={`absolute left-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full transition-all duration-500 ease-out ${
             isDarkMode ? 'bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.5)]' : 'bg-black'
          }`}
          style={{ width: `${progressPercentage}%` }}
        />
        
        {/* CAMADA 3 (Os Pontos/Dots): Flex Container por cima das linhas */}
        <div className="relative flex justify-between items-center w-full z-10">
          {nodes.map((index) => {
            // Calculate position percentage for this node (0, 33, 66, 100)
            const nodePosition = (index / (nodes.length - 1)) * 100;
            
            // Lógica de "Passed": Se a barra já passou por este ponto (com pequena margem)
            const isPassed = progressPercentage >= (nodePosition - 1); 

            // Estilos Básicos
            let nodeClasses = "rounded-full flex items-center justify-center transition-all duration-300 border-2 box-content";
            let sizeClasses = isPassed ? "w-5 h-5 scale-110" : "w-3 h-3";
            
            let colors = "";
            let style = {};
            
            if (isDarkMode) {
                if (isPassed) {
                    colors = "bg-red-600 border-red-600 shadow-[0_0_8px_rgba(220,38,38,0.5)] text-white";
                } else {
                    // O fundo do dot futuro deve ser da cor da página para ocultar a trilha que passa por trás
                    // Usamos bgColor se fornecido, senão o padrão dark mode #131213
                    style = { backgroundColor: bgColor || '#131213' };
                    colors = "border-gray-700";
                }
            } else {
                if (isPassed) {
                    colors = "bg-black border-black text-white";
                } else {
                    // O fundo do dot futuro deve ser da cor da página para ocultar a trilha que passa por trás
                    style = { backgroundColor: bgColor || '#ffffff' };
                    colors = "border-gray-300";
                }
            }

            return (
              <div 
                key={index}
                className={`${nodeClasses} ${sizeClasses} ${colors}`}
                style={style}
              >
                {isPassed && <Check size={12} strokeWidth={4} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;