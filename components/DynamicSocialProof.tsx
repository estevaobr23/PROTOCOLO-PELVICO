import React, { useState, useEffect } from 'react';
import { BarChart3, Star, Quote } from 'lucide-react';

interface DynamicSocialProofProps {
  onNext: () => void;
}

const testimonials = [
  {
    name: "Antônio C., 49 anos",
    text: "Sinceramente? Me sinto muito mais potente. A rigidez matinal voltou forte.",
    image: "https://imgur.com/KLIZLfh.png"
  },
  {
    name: "Marcos S., 25 anos",
    text: "Minha esposa notou a diferença na segunda semana. O controle agora é total.",
    image: "https://imgur.com/QaFoulA.png"
  },
  {
    name: "Felipe J., 37 anos",
    text: "Sinto minha testosterona no teto. Energia e disposição de sobra!",
    image: "https://imgur.com/e6Jyjlb.png"
  }
];

const DynamicSocialProof: React.FC<DynamicSocialProofProps> = ({ onNext }) => {
  const [progress, setProgress] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const slideDuration = 4000; // 4 seconds per slide
    const totalDuration = testimonials.length * slideDuration; // 12 seconds total
    const intervalTime = 50; 
    const steps = totalDuration / intervalTime;
    const increment = 100 / steps;

    let elapsed = 0;

    const timer = setInterval(() => {
      elapsed += intervalTime;

      // Update Progress
      setProgress((prev) => {
        const nextProgress = prev + increment;
        return nextProgress >= 100 ? 100 : nextProgress;
      });

      // Update Slide Index Logic
      if (elapsed < totalDuration) {
          const newIndex = Math.floor(elapsed / slideDuration);
          // Ensure we don't go out of bounds
          if (newIndex < testimonials.length) {
             setCurrentIndex(newIndex);
          }
      } else {
          // Finished - Auto Advance
          clearInterval(timer);
          onNext();
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onNext]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    // 1. Container Principal (O "Invólucro") com PADDING INFERIOR DE SEGURANÇA
    <div className="flex flex-col w-full items-center pb-40 animate-fade-in text-white relative">
      
      {/* HEADER / BADGE */}
      <div className="w-full flex flex-col items-center gap-4 text-center z-10 shrink-0">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500 shadow-lg shadow-orange-900/20">
          <BarChart3 className="w-4 h-4 text-white" />
          <span className="text-xs font-bold text-white tracking-wider uppercase">
            📊 LEVANTAMENTO DE ALUNOS
          </span>
        </div>
        
        {/* TÍTULO */}
        <h2 className="text-xl md:text-2xl font-bold leading-snug">
          <span className="text-green-400">8 de cada 10</span> homens recuperaram o controle total nas primeiras 3 semanas.
        </h2>
      </div>

      {/* 2. Controle da Imagem (O "Vilão") */}
      <div key={currentIndex} className="w-full flex flex-col items-center my-6 animate-fade-in z-0 relative shrink-0">
        {/* Removed box styling (bg, border, shadow) for a cleaner "floating" look */}
        <div className="relative w-full max-w-sm h-[50vh] max-h-[500px] min-h-[300px] flex items-center justify-center">
             <img 
                src={currentTestimonial.image} 
                alt={currentTestimonial.name} 
                className="w-full h-full object-contain" 
            />
            {/* Quote Icon inside image container */}
            <div className="absolute bottom-4 right-4 bg-green-500 rounded-full p-2 shadow-lg z-20">
                <Quote className="w-5 h-5 text-white fill-current" />
            </div>
        </div>
      </div>

      {/* 3. Tipografia e Espaçamento de Texto */}
      <div key={`text-${currentIndex}`} className="w-full max-w-sm flex flex-col items-center text-center space-y-3 z-10 animate-fade-in shrink-0">
         {/* NOME + ESTRELAS */}
         <div className="flex items-center gap-2">
            <div className="flex gap-0.5 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                ))}
            </div>
            <span className="text-gray-400 text-sm font-bold uppercase tracking-wide">
                • {currentTestimonial.name}
            </span>
        </div>

        {/* CITAÇÃO */}
        <blockquote className="text-lg md:text-xl text-gray-100 font-medium leading-relaxed italic">
            "{currentTestimonial.text}"
        </blockquote>
      </div>

      {/* 4. Barra de Carregamento (Rodapé Fixo com Fundo Sólido) */}
      <div className="fixed bottom-0 left-0 w-full bg-[#131213] pt-4 pb-8 px-6 z-50 border-t border-gray-800 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
         <div className="max-w-lg mx-auto space-y-3">
             <div className="flex justify-between items-end px-1">
                <span className="text-sm text-gray-400 font-medium animate-pulse">
                    Processando resultados e perfil...
                </span>
                <span className="text-xl font-bold text-brand-red font-mono tabular-nums">
                    {Math.round(progress)}%
                </span>
             </div>
             <div className="h-4 w-full bg-gray-800 rounded-full overflow-hidden border border-gray-700/50">
                <div 
                  className="h-full bg-gradient-to-r from-red-700 to-red-500 transition-all duration-75 ease-linear shadow-[0_0_15px_rgba(220,38,38,0.6)]"
                  style={{ width: `${progress}%` }}
                />
             </div>
          </div>
      </div>

    </div>
  );
};

export default DynamicSocialProof;