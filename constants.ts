import { QuizStep, StepType } from './types';

export const STEPS: QuizStep[] = [
  // --- SEÇÃO 1: Segmentação e Metas ---
  {
    id: 1,
    type: StepType.SINGLE_CHOICE,
    title: "Qual a sua idade?",
    options: [
      { label: "25 - 35", value: "25-35" },
      { label: "35 - 45", value: "35-45" },
      { label: "45 - 55", value: "45-55" },
      { label: "55+", value: "55+" }
    ]
  },
  {
    id: 2,
    type: StepType.SINGLE_CHOICE,
    title: "Qual é o seu objetivo principal?",
    subtitle: "Selecione a opção mais importante.",
    options: [
      { label: "Melhorar a ereção", value: "erection" },
      { label: "Melhorar o controle ejaculatório", value: "control" },
      { label: "Ambos", value: "both", description: "Melhorar a rigidez e o tempo" }
    ]
  },

  // --- SEÇÃO 2: Avaliação de Sintomas ---
  {
    id: 3,
    type: StepType.SINGLE_CHOICE,
    title: "Você tem dificuldade em conseguir uma ereção?",
    options: [
      { label: "Sempre", value: "always" },
      { label: "Frequentemente", value: "often" },
      { label: "Às vezes", value: "sometimes" },
      { label: "Raramente ou nunca", value: "rarely" }
    ]
  },
  {
    id: 4,
    type: StepType.SINGLE_CHOICE,
    title: "Você tem dificuldade em manter a ereção durante o ato?",
    options: [
      { label: "Sim, quase sempre perco", value: "yes_always" },
      { label: "Às vezes perco a rigidez", value: "yes_sometimes" },
      { label: "Não, mantenho até o fim", value: "no" }
    ]
  },
  {
    id: 5,
    type: StepType.SINGLE_CHOICE,
    title: "Há quanto tempo você sente que isso é um problema?",
    options: [
      { label: "Menos de 6 meses", value: "<6m" },
      { label: "6 meses a 1 ano", value: "6m-1y" },
      { label: "1 a 3 anos", value: "1-3y" },
      { label: "Mais de 3 anos", value: "3y+" }
    ]
  },
  {
    id: 6,
    type: StepType.SINGLE_CHOICE,
    title: "Com que frequência o problema ocorre?",
    options: [
      { label: "Toda vez", value: "every_time" },
      { label: "Na maioria das vezes", value: "majority" },
      { label: "Metade das vezes", value: "half" },
      { label: "Ocasionalmente", value: "occasional" }
    ]
  },
  {
    id: 7,
    type: StepType.INFO,
    title: "O Segredo: Músculos do Assoalho Pélvico",
    description: "A maioria dos homens ignora, mas a força da sua ereção e o controle da ejaculação dependem diretamente dos músculos PC (Pubococcígeos). Assim como qualquer músculo, eles podem ser fortalecidos.",
    image: "https://picsum.photos/600/400?grayscale&blur=2", // Placeholder for anatomical diagram
    buttonText: "Entendi, continuar"
  },
  {
    id: 8,
    type: StepType.SINGLE_CHOICE,
    title: "Você sente que ejacula mais rápido do que gostaria?",
    options: [
      { label: "Sim, muito mais rápido", value: "yes_fast" },
      { label: "Um pouco mais rápido", value: "yes_little" },
      { label: "Não, tenho bom controle", value: "no" }
    ]
  },

  // --- SEÇÃO 3: Ratings de Saúde e Bem-Estar (Escala 1-5) ---
  {
    id: 9,
    type: StepType.SCALE,
    title: "Como você avalia sua satisfação sexual atual?",
    minLabel: "Insatisfeito",
    maxLabel: "Muito Satisfeito"
  },
  {
    id: 10,
    type: StepType.INFO,
    title: "Exercícios Direcionados Funcionam",
    description: "Estudos clínicos mostram que exercícios específicos do assoalho pélvico podem aumentar a rigidez e prolongar a duração em até 400% nas primeiras 8 semanas.",
    image: "https://picsum.photos/600/400?grayscale",
    buttonText: "Continuar"
  },
  
  // NEW STEP INSERTED HERE
  {
    id: 101, // Unique ID to fit between 10 and 11 logic
    type: StepType.DYNAMIC_SOCIAL,
    title: "Levantamento de Alunos"
  },

  {
    id: 11,
    type: StepType.SCALE,
    title: "Como estão seus níveis de energia diários?",
    minLabel: "Baixa Energia",
    maxLabel: "Alta Energia"
  },
  {
    id: 12,
    type: StepType.SCALE,
    title: "Como você avalia sua saúde física geral?",
    minLabel: "Ruim",
    maxLabel: "Excelente"
  },
  {
    id: 13,
    type: StepType.SCALE,
    title: "Qual seu nível de estresse médio?",
    minLabel: "Sem Estresse",
    maxLabel: "Muito Estressado"
  },
  {
    id: 14,
    type: StepType.SCALE,
    title: "Como é a qualidade do seu sono?",
    minLabel: "Péssima",
    maxLabel: "Ótima"
  },

  // --- SEÇÃO 4: Performance e Psicologia ---
  {
    id: 15,
    type: StepType.SINGLE_CHOICE,
    title: "Sua parceira(o) sabe sobre essa dificuldade?",
    options: [
      { label: "Sim, conversamos sobre isso", value: "yes" },
      { label: "Ela suspeita, mas não falamos", value: "suspects" },
      { label: "Não, eu escondo", value: "no" },
      { label: "Não tenho parceira atualmente", value: "single" }
    ]
  },
  {
    id: 16,
    type: StepType.INFO,
    title: "Personalizando seu Plano",
    description: "Com base nas suas respostas até agora, estamos identificando os gatilhos físicos e psicológicos que afetam sua performance. As próximas perguntas refinarão seu plano.",
    buttonText: "Continuar Personalização"
  },
  {
    id: 17,
    type: StepType.SINGLE_CHOICE,
    title: "Qual a duração média do ato antes da ejaculação?",
    options: [
      { label: "Menos de 2 minutos", value: "<2m" },
      { label: "2 a 5 minutos", value: "2-5m" },
      { label: "5 a 10 minutos", value: "5-10m" },
      { label: "Mais de 10 minutos", value: "10m+" }
    ]
  },
  {
    id: 18,
    type: StepType.SINGLE_CHOICE,
    title: "Você sente ansiedade antes ou durante o sexo?",
    options: [
      { label: "Sempre fico ansioso", value: "always" },
      { label: "Muitas vezes", value: "often" },
      { label: "Às vezes", value: "sometimes" },
      { label: "Raramente", value: "rarely" }
    ]
  },
  {
    id: 19,
    type: StepType.SINGLE_CHOICE,
    title: "O quanto você está motivado para resolver isso?",
    options: [
      { label: "Extremamente motivado", value: "extreme" },
      { label: "Muito motivado", value: "very" },
      { label: "Um pouco motivado", value: "little" }
    ]
  },
  {
    id: 20,
    type: StepType.SINGLE_CHOICE,
    title: "O que mudaria na sua vida ao resolver isso?",
    options: [
      { label: "Mais autoconfiança", value: "confidence" },
      { label: "Salvar meu relacionamento", value: "relationship" },
      { label: "Me sentir viril novamente", value: "virility" },
      { label: "Todas as anteriores", value: "all", description: "Transformação completa" }
    ]
  },

  // --- SEÇÃO 5: Estilo de Vida e Habilidades ---
  {
    id: 21,
    type: StepType.SINGLE_CHOICE,
    title: "Consumo de álcool semanal:",
    options: [
      { label: "Não bebo", value: "none" },
      { label: "Ocasionalmente (1-3 drinks)", value: "light" },
      { label: "Moderado (4-10 drinks)", value: "moderate" },
      { label: "Frequente (10+ drinks)", value: "heavy" }
    ]
  },
  {
    id: 22,
    type: StepType.SINGLE_CHOICE,
    title: "Pratica exercícios físicos?",
    options: [
      { label: "Sedentário", value: "none" },
      { label: "1-2 vezes por semana", value: "light" },
      { label: "3+ vezes por semana", value: "active" }
    ]
  },
  {
    id: 23,
    type: StepType.SINGLE_CHOICE,
    title: "Como é sua dieta?",
    options: [
      { label: "Muito saudável", value: "healthy" },
      { label: "Média", value: "average" },
      { label: "Como muito fast-food/açúcar", value: "poor" }
    ]
  },
  {
    id: 24,
    type: StepType.SINGLE_CHOICE,
    title: "Você fuma?",
    options: [
      { label: "Sim", value: "yes" },
      { label: "Não", value: "no" },
      { label: "Parei recentemente", value: "quit" }
    ]
  },
  {
    id: 25,
    type: StepType.SCALE,
    title: "Quão comprometido você está em dedicar 10 min/dia?",
    minLabel: "Pouco",
    maxLabel: "100% Comprometido"
  },
  {
    id: 26,
    type: StepType.SINGLE_CHOICE,
    title: "Você já tentou outros métodos?",
    options: [
      { label: "Pílulas / Medicamentos", value: "pills" },
      { label: "Terapia", value: "therapy" },
      { label: "Exercícios aleatórios", value: "exercises" },
      { label: "Nenhum método anterior", value: "none" }
    ]
  },
  {
    id: 27,
    type: StepType.INFO,
    title: "Resumo dos Objetivos",
    description: "Analisamos seu perfil. Seu caso mostra forte indicação de melhoria com o protocolo neuromuscular. Os próximos passos confirmarão sua elegibilidade para o programa avançado.",
    buttonText: "Verificar Elegibilidade Final"
  },
  {
    id: 28,
    type: StepType.SCALE,
    title: "Nível de confiança atual na cama:",
    minLabel: "Zero Confiança",
    maxLabel: "Confiança Total"
  },
  {
    id: 29,
    type: StepType.SCALE,
    title: "Satisfação geral com seu relacionamento:",
    minLabel: "Insatisfeito",
    maxLabel: "Plenamente Feliz"
  },

  // --- SEÇÃO 6: Fase de Transição ---
  {
    id: 30,
    type: StepType.CONSENT,
    title: "Processamento de Dados",
    description: "Estamos prontos para gerar seu plano. Seus dados são processados de forma segura e anônima.",
    buttonText: "Gerar Meu Plano Agora"
  },
  {
    id: 31,
    type: StepType.LOADING,
    title: "Analisando..."
  },
  {
    id: 32,
    type: StepType.SOCIAL_PROOF,
    title: "Você não está sozinho.",
    description: "Mais de 4 milhões de homens já usaram este método para recuperar a potência e o controle.",
    image: "https://picsum.photos/600/300?grayscale",
    buttonText: "Ver meu Resultado"
  },
  {
    id: 33,
    type: StepType.SALES,
    title: "Seu Plano Está Pronto",
    description: "Oferta especial por tempo limitado."
  }
];