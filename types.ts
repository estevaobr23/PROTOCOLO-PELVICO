export enum StepType {
  SINGLE_CHOICE = 'SINGLE_CHOICE',
  SCALE = 'SCALE',
  INFO = 'INFO',
  LOADING = 'LOADING',
  CONSENT = 'CONSENT',
  SOCIAL_PROOF = 'SOCIAL_PROOF',
  EMAIL = 'EMAIL',
  DYNAMIC_SOCIAL = 'DYNAMIC_SOCIAL',
  SALES = 'SALES'
}

export interface Option {
  label: string;
  value: string;
  description?: string; // Subtitle text for the option
}

export interface QuizStep {
  id: number;
  type: StepType;
  title?: string;
  subtitle?: string;
  description?: string; // For info screens
  options?: Option[]; // For single choice
  image?: string; // For info screens
  minLabel?: string; // For scale
  maxLabel?: string; // For scale
  buttonText?: string; // For info screens
}

export interface QuizState {
  currentStepIndex: number;
  answers: Record<number, string | number>;
  isAnalysing: boolean;
}