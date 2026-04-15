import React from 'react';
import { ArrowRight, Lock, EyeOff, ShieldCheck, CheckCircle2, TrendingUp } from 'lucide-react';

interface DiagnosticDashboardProps {
  onNext: () => void;
}

const DiagnosticDashboard: React.FC<DiagnosticDashboardProps> = ({ onNext }) => {
  return (
    <div className="flex-1 flex flex-col items-center w-full animate-fade-in pb-6">
      
      {/* 1. Header Visual: Step Indicator (Timeline) */}
      <div className="w-full flex justify-between items-center mb-8 px-2">
        <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Análise</span>
        </div>
        <div className="h-[2px] flex-1 bg-green-100 mx-2 mb-4 relative">
            <div className="absolute inset-0 bg-green-500 w-full h-full"></div>
        </div>
        <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Dados</span>
        </div>
        <div className="h-[2px] flex-1 bg-gray-100 mx-2 mb-4 relative">
             <div className="absolute inset-0 bg-green-500 w-1/2 h-full"></div>
        </div>
        <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center shadow-lg shadow-red-200">
                <span className="text-xs font-bold">3</span>
            </div>
            <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wide">Relatório</span>
        </div>
      </div>

      {/* A) Título de Confirmação */}
      <div className="text-center mb-6 px-1">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
          Análise concluída com sucesso.
        </h2>
        <p className="text-gray-500 text-sm md:text-base leading-relaxed">
          Cruzamos suas respostas com nosso banco de dados clínico. Veja sua projeção:
        </p>
      </div>

      {/* B) O GRÁFICO DE PROJEÇÃO (Elemento Hero) */}
      <div className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-8 shadow-sm relative overflow-hidden">
         {/* Background Decoration */}
         <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full pointer-events-none"></div>

         <div className="space-y-6 relative z-10">
            {/* Barra 1: Situação Atual */}
            <div>
                <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-semibold text-gray-500">Sua Performance Hoje</span>
                    <span className="text-xs font-bold text-red-400 bg-red-50 px-2 py-0.5 rounded-md border border-red-100">Baixa</span>
                </div>
                <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-red-400 w-[30%] rounded-full opacity-80"></div>
                </div>
            </div>

            {/* Barra 2: Potencial Estimado */}
            <div className="relative">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold text-gray-900 flex items-center gap-2">
                        Potencial com o Protocolo
                        <TrendingUp className="w-4 h-4 text-green-600" />
                    </span>
                    {/* Badge flutuante sobre a barra */}
                    <span className="text-[10px] font-bold text-white bg-green-600 px-2 py-1 rounded-full shadow-md animate-bounce">
                        7x Mais Potência
                    </span>
                </div>
                <div className="h-5 w-full bg-gray-200 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-gradient-to-r from-green-500 to-green-400 w-[94%] rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)] relative">
                        <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
                    </div>
                </div>
            </div>
         </div>
      </div>

      {/* C) Pontuação de Compatibilidade */}
      <div className="text-center mb-8">
        <div className="inline-block relative">
             <span className="text-5xl md:text-6xl font-extrabold text-green-600 tracking-tight">
                94%
             </span>
             <CheckCircle2 className="w-6 h-6 text-green-500 absolute -top-1 -right-4 fill-green-100" />
        </div>
        <p className="text-gray-600 font-medium mt-1">
            de <span className="font-bold text-gray-900">Compatibilidade</span> detectada para o seu perfil.
        </p>
      </div>

      {/* D) Grid de Segurança (Trust Badges) */}
      <div className="grid grid-cols-3 gap-2 w-full mb-8">
        <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-gray-100 shadow-sm text-center">
            <Lock className="w-5 h-5 text-gray-400 mb-2" />
            <span className="text-[10px] font-semibold text-gray-500 leading-tight">Criptografia<br/>SSL 256-bit</span>
        </div>
        <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-gray-100 shadow-sm text-center">
            <EyeOff className="w-5 h-5 text-gray-400 mb-2" />
            <span className="text-[10px] font-semibold text-gray-500 leading-tight">Sigilo Total<br/>na Fatura</span>
        </div>
        <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-gray-100 shadow-sm text-center">
            <ShieldCheck className="w-5 h-5 text-gray-400 mb-2" />
            <span className="text-[10px] font-semibold text-gray-500 leading-tight">Resultados<br/>Comprovados</span>
        </div>
      </div>

      {/* E) Botão de Ação (CTA Final) */}
      <div className="w-full mt-auto">
        <button
            onClick={onNext}
            className="w-full py-4 px-6 bg-brand-red text-white text-lg md:text-xl font-bold rounded-2xl shadow-xl shadow-red-900/20 hover:bg-red-600 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 animate-pulse hover:animate-none"
        >
            Gerar Meu Plano Agora
            <ArrowRight className="w-6 h-6" />
        </button>
      </div>

    </div>
  );
};

export default DiagnosticDashboard;