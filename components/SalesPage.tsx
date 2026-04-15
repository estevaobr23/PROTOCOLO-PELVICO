import React, { useState, useEffect } from 'react';
import { 
  Timer, 
  Activity, 
  Target, 
  Shield, 
  ThumbsUp, 
  Heart, 
  ArrowUp, 
  Check, 
  ArrowRight, 
  Lock,
  Star,
  ArrowDown
} from 'lucide-react';

interface SalesPageProps {
  onCheckout: () => void;
}

const SalesPage: React.FC<SalesPageProps> = ({ onCheckout }) => {
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 28);
    const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
    const dateEl = document.getElementById('svg-date');
    if (dateEl) dateEl.textContent = d.getDate() + ' de ' + months[d.getMonth()];

    const rvRect = document.getElementById('rv-rect');
    const totalW = 245;
    const elements = [
      { id: 'dot-agora',     from: 0.00 },
      { id: 'lbl-agora',     from: 0.00 },
      { id: 'g-improvement', from: 0.58 },
      { id: 'g-sustained',   from: 0.88 },
      { id: 'g-datebox',     from: 0.92 },
    ];

    let start: number | null = null;
    const dur = 2400;
    function ease(t: number) { return t < 0.5 ? 2*t*t : -1+(4-2*t)*t; }

    function frame(ts: number) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const e = ease(p);
      if (rvRect) rvRect.setAttribute('width', (e * totalW).toString());
      elements.forEach(el => {
        const node = document.getElementById(el.id);
        if (!node) return;
        const local = Math.max(0, Math.min(1, (p - el.from) / 0.12));
        node.setAttribute('opacity', local.toFixed(2));
      });
      if (p < 1) requestAnimationFrame(frame);
    }

    const timeout = setTimeout(() => requestAnimationFrame(frame), 300);
    return () => clearTimeout(timeout);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const scrollToOffer = () => {
    const offerElement = document.getElementById('offer-section');
    if (offerElement) {
      offerElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getDynamicDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 28);
    const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
    return `${d.getDate()} de ${months[d.getMonth()]} de ${d.getFullYear()}`;
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 pb-24">
      {/* Header (Não Fixo) com Logo */}
      <header className="w-full h-20 bg-white flex items-center justify-center shadow-sm mb-4">
        <img 
          src="https://imgur.com/XNyqEdS.png" 
          alt="Dr. Kegel Logo" 
          className="w-44 object-contain" 
        />
      </header>
      
      <div className="max-w-md mx-auto px-4">
        
        {/* BLOCO 2: O DIAGNÓSTICO (ANTES VS DEPOIS) */}
        <div className="mt-4 mb-8 text-center flex flex-col items-center">
           <h1 className="text-2xl font-extrabold text-gray-900 mb-3 leading-tight px-2">
             Isolamos a falha mecânica que está <span className="text-red-600">travando você.</span>
           </h1>
           <p className="text-sm text-gray-500 font-medium mb-8 px-4">
             Seu protocolo personalizado para recuperar o controle absoluto está pronto.
           </p>
           
           {/* Imagem Hero ATUALIZADA */}
           <div className="w-full mb-4">
             <img 
               src="https://i.imgur.com/EHFTILU.png" 
               alt="Análise Gráfica Antes e Depois" 
               className="w-full h-auto object-contain rounded-xl"
             />
           </div>

           {/* Labels Emocionais */}
           <div className="grid grid-cols-2 gap-4 w-full mb-8 px-1">
             <div className="text-left">
               <p className="text-[11px] font-bold text-gray-400 leading-tight uppercase tracking-tight">
                 Pressão vazando.<br/>Controle perdido.
               </p>
             </div>
             <div className="text-right">
               <p className="text-[11px] font-bold text-green-500 leading-tight uppercase tracking-tight">
                 Trava reativada.<br/>Domínio total.
               </p>
             </div>
           </div>

           {/* Métricas Visuais */}
           <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100 w-full mb-6">
              {/* Coluna 1: Antes */}
              <div className="flex flex-col items-center">
                 <span className="text-xs font-bold text-gray-500 mb-2 uppercase">Performance Antes</span>
                 <div className="flex gap-1 w-full max-w-[80px]">
                    <div className="h-2 w-full bg-red-500 rounded-full"></div>
                    <div className="h-2 w-full bg-gray-200 rounded-full"></div>
                    <div className="h-2 w-full bg-gray-200 rounded-full"></div>
                 </div>
                 <span className="text-[10px] text-red-500 font-bold mt-1">Crítica</span>
              </div>

              {/* Coluna 2: Depois */}
              <div className="flex flex-col items-center border-l border-gray-200 pl-4">
                 <span className="text-xs font-bold text-gray-900 mb-2 uppercase">Performance Após</span>
                 <div className="flex gap-1 w-full max-w-[80px]">
                    <div className="h-2 w-full bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                    <div className="h-2 w-full bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                    <div className="h-2 w-full bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                 </div>
                 <span className="text-[10px] text-green-600 font-bold mt-1">Otimizada</span>
              </div>
           </div>

           {/* Box de Data Dinâmica */}
           <div className="w-full bg-blue-50 border border-blue-100 rounded-xl p-4 shadow-sm">
             <p className="text-[11px] text-blue-900 font-medium text-center leading-relaxed">
               Com base nas suas respostas, você pode notar melhora visível até <span className="font-bold underline decoration-blue-300 underline-offset-2">{getDynamicDate()}</span>
             </p>
           </div>
        </div>

        {/* BLOCO 3: O QUE O PROTOCOLO VAI CORRIGIR */}
        <div className="mb-10">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-1">
             O que o seu protocolo vai corrigir:
           </p>
           
           <div className="space-y-3">
              {[
                { 
                  icon: Activity, 
                  title: "Firmeza de rocha na hora H", 
                  subtitle: "Função erétil", 
                  badge: "Semana 1",
                  iconBg: "bg-red-50",
                  iconColor: "text-red-500",
                  badgeStyle: "bg-green-50 text-green-600 border-green-100"
                },
                { 
                  icon: Target, 
                  title: "Você decide a hora que acaba", 
                  subtitle: "Controle ejaculatório", 
                  badge: "Semana 1",
                  iconBg: "bg-orange-50",
                  iconColor: "text-orange-500",
                  badgeStyle: "bg-green-50 text-green-600 border-green-100"
                },
                { 
                  icon: Shield, 
                  title: "Base pélvica reativada", 
                  subtitle: "Saúde da próstata", 
                  badge: "Semana 2",
                  iconBg: "bg-purple-50",
                  iconColor: "text-purple-500",
                  badgeStyle: "bg-blue-50 text-blue-600 border-blue-100"
                },
                { 
                  icon: ThumbsUp, 
                  title: "Fim da ansiedade antes do sexo", 
                  subtitle: "Confiança masculina", 
                  badge: "Semana 3",
                  iconBg: "bg-yellow-50",
                  iconColor: "text-yellow-500",
                  badgeStyle: "bg-yellow-50 text-yellow-600 border-yellow-100"
                },
                { 
                  icon: Heart, 
                  title: "Ela impressionada de novo", 
                  subtitle: "Felicidade no relacionamento", 
                  badge: "Semana 4",
                  iconBg: "bg-pink-50",
                  iconColor: "text-pink-500",
                  badgeStyle: "bg-pink-50 text-pink-600 border-pink-100"
                }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-[#f9f9f9] p-4 rounded-xl border-[0.5px] border-gray-200 shadow-sm">
                   <div className="flex items-center gap-3">
                      <div className={`p-2.5 ${item.iconBg} rounded-xl ${item.iconColor}`}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 text-[13px] leading-tight">{item.title}</span>
                        <span className="text-[11px] text-gray-400 font-medium mt-0.5">{item.subtitle}</span>
                      </div>
                   </div>
                   <div className={`px-2.5 py-1 rounded-md border text-[10px] font-bold whitespace-nowrap ${item.badgeStyle}`}>
                      {item.badge}
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* BLOCO 4: CURVA DE RESULTADOS (ANIMATED CHART) */}
        <div className="mb-12">
          <style>{`
            .chart-card-new { background: #fff; border: 0.5px solid #e0e0e0; border-radius: 14px; padding: 20px 16px 20px; }
            .chart-label-new { font-size: 13px; font-weight: 500; color: #1a1a1a; text-align: center; margin-bottom: 12px; }
          `}</style>
          
          <div className="mb-4 px-1">
            <h2 className="text-xl font-bold text-gray-900 leading-tight">Quando esperar resultados?</h2>
            <p className="text-sm text-gray-500 mt-1">Com base nas suas respostas, você pode atingir melhorias visíveis em:</p>
          </div>

          <div className="chart-card-new shadow-sm">
            <div className="chart-label-new">Efeito do Protocolo Pélvico</div>
            <svg width="100%" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444"/>
                  <stop offset="40%" stopColor="#f97316"/>
                  <stop offset="65%" stopColor="#eab308"/>
                  <stop offset="85%" stopColor="#22c55e"/>
                  <stop offset="100%" stopColor="#15803d"/>
                </linearGradient>
                <clipPath id="rv">
                  <rect id="rv-rect" x="0" y="0" width="0" height="220"/>
                </clipPath>
              </defs>
              <text transform="rotate(-90,14,100)" x="14" y="100" textAnchor="middle" fontSize="9" fill="#aaa">Melhorias Visíveis</text>
              <line x1="38" y1="40" x2="325" y2="40" stroke="#f0f0f0" strokeWidth="0.5"/>
              <line x1="38" y1="65" x2="325" y2="65" stroke="#f0f0f0" strokeWidth="0.5"/>
              <line x1="38" y1="90" x2="325" y2="90" stroke="#f0f0f0" strokeWidth="0.5"/>
              <line x1="38" y1="115" x2="325" y2="115" stroke="#f0f0f0" strokeWidth="0.5"/>
              <line x1="38" y1="140" x2="325" y2="140" stroke="#ddd" strokeWidth="0.5"/>
              <text x="60"  y="152" textAnchor="middle" fontSize="9" fill="#aaa">Sem 1</text>
              <text x="108" y="152" textAnchor="middle" fontSize="9" fill="#aaa">Sem 2</text>
              <text x="156" y="152" textAnchor="middle" fontSize="9" fill="#aaa">Sem 3</text>
              <text x="204" y="152" textAnchor="middle" fontSize="9" fill="#aaa">Sem 4</text>
              <text x="252" y="152" textAnchor="middle" fontSize="9" fill="#aaa">Sem 5</text>
              <text x="300" y="152" textAnchor="middle" fontSize="9" fill="#aaa">Sem 6</text>
              <text x="60" y="127" textAnchor="middle" fontSize="9" fill="#ef4444" id="lbl-agora" opacity="0">Agora</text>
              <circle cx="60" cy="135" r="4" fill="#ef4444" id="dot-agora" opacity="0"/>
              <path d="M60,135 C82,127 96,117 112,104 C132,87 145,77 162,63 C180,49 194,41 212,33 C230,26 252,23 276,21 C288,20 295,20 300,20" fill="none" stroke="url(#cg)" strokeWidth="3.5" strokeLinecap="round" clipPath="url(#rv)"/>
              <g id="g-improvement" opacity="0">
                <circle cx="212" cy="33" r="4" fill="#22c55e"/>
                <line x1="212" y1="29" x2="212" y2="56" stroke="#555" strokeWidth="0.5" strokeDasharray="2,2"/>
                <rect x="152" y="56" width="120" height="18" rx="9" fill="#fff" stroke="#222" strokeWidth="0.8"/>
                <text x="212" y="68" textAnchor="middle" fontSize="9" fill="#222" fontWeight="500">Melhorias Notáveis</text>
              </g>
              <g id="g-sustained" opacity="0">
                <circle cx="300" cy="20" r="4" fill="#15803d"/>
                <line x1="300" y1="16" x2="300" y2="36" stroke="#555" strokeWidth="0.5" strokeDasharray="2,2"/>
                <rect x="178" y="36" width="144" height="18" rx="9" fill="#fff" stroke="#222" stroke-width="0.8"/>
                <text x="250" y="48" textAnchor="middle" fontSize="9" fill="#222" fontWeight="500">Progresso Sustentado</text>
              </g>
              <g id="g-datebox" opacity="0">
                <rect x="95" y="162" width="150" height="36" rx="9" fill="#fff" stroke="#222" strokeWidth="0.8"/>
                <text x="170" y="175" textAnchor="middle" fontSize="9" fill="#888">Melhora visível até</text>
                <text x="170" y="189" textAnchor="middle" fontSize="13" fill="#15803d" fontWeight="500" id="svg-date"></text>
              </g>
            </svg>
          </div>
        </div>

        {/* --- NOVA SEÇÃO: VALUE STACKING DE BÔNUS (VERTICAL FIX) --- */}
        <div className="mb-12">
           <h2 className="text-xl font-bold text-center text-gray-900 mb-6 px-1 leading-tight">
             🎁 Presentes Exclusivos Liberados no Seu Plano Hoje:
           </h2>

           <div className="space-y-6">
              {/* Card 1 - Testosterona */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-md relative overflow-visible flex flex-col items-center text-center">
                 <div className="absolute -top-3 right-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm z-10">
                    Valor original: R$ 67,00 (HOJE: GRÁTIS)
                 </div>
                 <h3 className="font-bold text-lg text-gray-900 leading-tight mb-4 mt-2">
                    BÔNUS 1: O Efeito "Madeira Matinal"
                 </h3>
                 <div className="w-full h-56 mb-4 relative flex items-center justify-center">
                    <img src="https://i.imgur.com/1ZomAkq.png" alt="Bônus 1" className="h-full w-auto object-contain drop-shadow-xl hover:scale-105 transition-transform" />
                 </div>
                 <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
                    Como forçar seu corpo a acordar todos os dias com o vigor, a dureza e a energia dos seus 18 anos.
                 </p>
              </div>

              {/* Card 2 - Mente */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-md relative overflow-visible flex flex-col items-center text-center">
                 <div className="absolute -top-3 right-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm z-10">
                    Valor original: R$ 67,00 (HOJE: GRÁTIS)
                 </div>
                 <h3 className="font-bold text-lg text-gray-900 leading-tight mb-4 mt-2">
                    BÔNUS 2: O Comando do Freio
                 </h3>
                 <div className="w-full h-56 mb-4 relative flex items-center justify-center">
                    <img src="https://i.imgur.com/jfOgiw5.png" alt="Bônus 2" className="h-full w-auto object-contain drop-shadow-xl hover:scale-105 transition-transform" />
                 </div>
                 <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
                    Como dominar a própria sensibilidade para ditar o ritmo e escolher a hora exata em que o jogo vai acabar.
                 </p>
              </div>

              {/* Card 3 - Nutrição */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-md relative overflow-visible flex flex-col items-center text-center">
                 <div className="absolute -top-3 right-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm z-10">
                    Valor original: R$ 67,00 (HOJE: GRÁTIS)
                 </div>
                 <h3 className="font-bold text-lg text-gray-900 leading-tight mb-4 mt-2">
                    BÔNUS 3: O Combustível da Rocha
                 </h3>
                 <div className="w-full h-56 mb-4 relative flex items-center justify-center">
                    <img src="https://i.imgur.com/z7sMWaA.png" alt="Bônus 3" className="h-full w-auto object-contain drop-shadow-xl hover:scale-105 transition-transform" />
                 </div>
                 <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
                    O que comer (e o que evitar) 2 horas antes de ir para a cama para garantir uma firmeza inabalável.
                 </p>
              </div>
           </div>
        </div>

        {/* BLOCO 5: A OFERTA IRRESISTÍVEL (VALUE STACKING) */}
        <div id="offer-section" className="relative bg-blue-50/50 rounded-3xl p-6 border border-blue-100 shadow-xl mb-12 overflow-hidden">
           {/* Decorative Blur */}
           <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-200/30 rounded-full blur-3xl pointer-events-none"></div>

           {/* PASSO 1: FAIXA DE ANCORAGEM/URGÊNCIA */}
           <div className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-2 rounded-lg inline-flex items-center gap-2 mb-6 border border-amber-200 w-full leading-snug">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
              </span>
              <span>⚠️ <strong>OFERTA DE LANÇAMENTO:</strong> O preço voltará para R$ 97,00 em breve. Aproveite o lote atual.</span>
           </div>

           {/* PASSO 2: MOCKUP PRINCIPAL ATUALIZADO E CORRIGIDO */}
           <div className="w-full flex justify-center mb-8 relative z-10">
              <img 
                src="https://i.imgur.com/BgRVRTn.png" 
                alt="Pack Dr. Kegel Completo"
                className="w-full max-w-[280px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
           </div>

           {/* PASSO 3: LISTA DE BÔNUS SIMPLIFICADA */}
           <div className="space-y-3 mb-8 relative z-10 text-left pl-2">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">O que está incluso:</h3>
              
              {/* Itens Principais */}
              <div className="flex items-center gap-3">
                   <Check className="w-5 h-5 text-green-600 shrink-0" strokeWidth={3} />
                   <span className="text-sm font-bold text-gray-900">
                     Manual de Ativação Pélvica
                   </span>
              </div>
              <div className="flex items-center gap-3">
                   <Check className="w-5 h-5 text-green-600 shrink-0" strokeWidth={3} />
                   <span className="text-sm font-bold text-gray-900">
                     Protocolo de Blindagem (10 Níveis)
                   </span>
              </div>
              <div className="flex items-center gap-3">
                   <Check className="w-5 h-5 text-green-600 shrink-0" strokeWidth={3} />
                   <span className="text-sm font-bold text-gray-900">
                     Rotina Expressa de 5 Minutos
                   </span>
              </div>

              <div className="my-2 border-t border-blue-200/50 w-full opacity-50"></div>

              {/* BÔNUS VIP (Apenas Títulos) */}
              <div className="flex items-center gap-3">
                   <Check className="w-5 h-5 text-green-600 shrink-0" strokeWidth={3} />
                   <span className="text-sm font-bold text-gray-900">
                     🎁 BÔNUS VIP 1: O Efeito "Madeira Matinal"
                   </span>
              </div>
              <div className="flex items-center gap-3">
                   <Check className="w-5 h-5 text-green-600 shrink-0" strokeWidth={3} />
                   <span className="text-sm font-bold text-gray-900">
                     🎁 BÔNUS VIP 2: O Comando do Freio
                   </span>
              </div>
              <div className="flex items-center gap-3">
                   <Check className="w-5 h-5 text-green-600 shrink-0" strokeWidth={3} />
                   <span className="text-sm font-bold text-gray-900">
                     🎁 BÔNUS VIP 3: O Combustível da Rocha
                   </span>
              </div>
           </div>

           {/* PASSO 4: ANCORAGEM DE PREÇO */}
           <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center mb-6 shadow-sm relative z-10">
              <p className="text-gray-400 text-sm line-through mb-1">
                De R$ 97,00
              </p>
              <div className="flex flex-col items-center">
                 <span className="text-sm text-gray-600 font-medium">Por apenas</span>
                 <span className="text-4xl font-extrabold text-green-600 tracking-tight my-1">
                   R$ 32,90
                 </span>
                 <span className="text-[10px] text-gray-400 font-medium bg-gray-100 px-2 py-0.5 rounded-md mt-1">
                   Pagamento Único • Acesso Vitalício
                 </span>
              </div>
           </div>

           {/* CTA Principal */}
           <button
             onClick={onCheckout}
             className="w-full py-4 px-4 bg-green-600 text-white rounded-xl shadow-lg shadow-green-900/30 hover:bg-green-500 transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center relative z-10 group"
           >
              <span className="text-xl font-bold flex items-center gap-2">
                QUERO MEU PLANO AGORA
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
              </span>
              <span className="text-[10px] font-medium opacity-90 mt-1 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Compra Segura • Garantia de 30 Dias
              </span>
           </button>
        </div>

        {/* BLOCO 6: PROVA SOCIAL & GARANTIA */}
        <div className="mb-8">
           <h2 className="text-xl font-bold text-gray-900 mb-6 px-1">
             Histórias de Sucesso dos Nossos Alunos
           </h2>
           
           <div className="space-y-6 mb-12">
             {/* Card Composto 1 - Roberto */}
             <div className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                <img 
                  src="https://imgur.com/Cyl1o5d.png" 
                  alt="Depoimento Roberto" 
                  className="w-full h-auto object-cover border-b border-gray-100" 
                />
                <div className="bg-gray-50 p-5">
                   <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-gray-900 text-sm">Roberto, 52 anos</span>
                      <div className="flex text-yellow-400 gap-0.5">
                        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                      </div>
                   </div>
                   <p className="text-gray-700 text-sm italic leading-relaxed">
                     "Eu era extremamente cético. Já tinha gasto rios de dinheiro com pílulas azuis que só me davam dor de cabeça e palpitação. Em 12 dias aplicando os micro-movimentos do método, minha esposa até perguntou o que eu estava tomando. Controle absoluto, firmeza de rocha que eu não via há 10 anos. Vale cada centavo."
                   </p>
                </div>
             </div>

             {/* Card Composto 2 - Thiago */}
             <div className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                <img 
                  src="https://imgur.com/3a0HNKV.png" 
                  alt="Depoimento Thiago" 
                  className="w-full h-auto object-cover border-b border-gray-100" 
                />
                <div className="bg-gray-50 p-5">
                   <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-gray-900 text-sm">Thiago, 28 anos</span>
                      <div className="flex text-yellow-400 gap-0.5">
                        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                      </div>
                   </div>
                   <p className="text-gray-700 text-sm italic leading-relaxed">
                     "Literalmente salvou meu noivado. A ansiedade antes da 'hora H' sumiu porque agora eu sei exatamente como travar o músculo certo. Fui de durar 2 minutos para mais de 15 brincando. Obrigado pela transparência, Doutor."
                   </p>
                </div>
             </div>
           </div>

           {/* Selo de Garantia 100% FLUTUANTE */}
           <div className="text-center mb-6">
              <img 
                src="https://i.imgur.com/9oXe9zS.png" 
                alt="Garantia de 30 Dias" 
                className="w-64 mx-auto my-6 mix-blend-multiply transition-transform hover:scale-105"
              />
              
              {/* Copy da Garantia (Box Abaixo) */}
              <div className="bg-gray-50 p-4 rounded-xl text-center border border-gray-100 shadow-sm max-w-sm mx-auto">
                 <p className="text-gray-900 font-bold text-sm mb-1">
                   Risco Zero para Você
                 </p>
                 <p className="text-gray-600 text-xs leading-relaxed">
                   Você tem <strong>30 dias de garantia incondicional</strong>. Teste o protocolo sem riscos. Se não notar resultados, devolvemos 100% do seu dinheiro. Sem perguntas.
                 </p>
              </div>
           </div>
        </div>

        {/* BLOCO 7: FOOTER CTA (VOLTAR PARA OFERTA) */}
        <div className="mt-8 mb-6 px-2">
             <button
               onClick={scrollToOffer}
               className="w-full py-4 bg-green-600 text-white font-bold rounded-xl shadow-lg hover:bg-green-500 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
             >
               <ArrowUp className="w-5 h-5" />
               Quero Aproveitar Meu Desconto
             </button>
        </div>

      </div>
    </div>
  );
};

export default SalesPage;