import React, { useState, useEffect } from 'react';
import { STEPS } from './constants';
import { StepType, QuizState } from './types';
import ProgressBar from './components/ProgressBar';
import SingleChoice from './components/SingleChoice';
import ScaleRating from './components/ScaleRating';
import InfoScreen from './components/InfoScreen';
import ScientificFact from './components/ScientificFact';
import DynamicSocialProof from './components/DynamicSocialProof';
import LoadingAnalysis from './components/LoadingAnalysis';
import EmailCapture from './components/EmailCapture';
import HealthAnalysisTransition from './components/HealthAnalysisTransition';
import ProtocolSummary from './components/ProtocolSummary';
import DiagnosticDashboard from './components/DiagnosticDashboard';
import WallOfFame from './components/WallOfFame';
import SalesPage from './components/SalesPage';
import { ArrowLeft, ArrowRight, FileEdit } from 'lucide-react';

// The final destination URL (Checkout)
const CHECKOUT_URL = "https://pay.cakto.com.br/cu9mdr4_770962"; 

function App() {
  const [state, setState] = useState<QuizState>({
    currentStepIndex: 0,
    answers: {},
    isAnalysing: false,
  });

  const currentStep = STEPS[state.currentStepIndex];
  
  // Calculate progress
  // Since we added a step, the total visual steps logic remains slightly abstract 
  // but we ensure it doesn't break the bar.
  const visibleProgressStep = Math.min(state.currentStepIndex + 1, STEPS.length); 

  // Dark Mode Logic: Now includes DYNAMIC_SOCIAL and ID 27 (Protocol Summary)
  const isDarkMode = currentStep.type === StepType.INFO || currentStep.type === StepType.DYNAMIC_SOCIAL || currentStep.id === 27; 

  // Special Background Logic for ID 27
  const isTacticalPanel = currentStep.id === 27;
  
  // Determine exact background color string for passing to components (like ProgressBar dots masking)
  const getBackgroundColor = () => {
    if (isTacticalPanel) return '#181c1e';
    if (isDarkMode) return '#131213';
    return '#ffffff';
  };

  const backgroundColor = getBackgroundColor();

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state.currentStepIndex]);

  // Helper for next step logic (needed inside handleAnswer)
  const performNextStep = () => {
     setState((prev) => {
        if (prev.currentStepIndex < STEPS.length - 1) {
            return {
                ...prev,
                currentStepIndex: prev.currentStepIndex + 1
            };
        }
        return prev;
     });
  };

  const handleAnswer = (value: string | number) => {
    // Defensive check: Ensure we only store primitive values to avoid circular structure errors
    if (typeof value !== 'string' && typeof value !== 'number') {
      return;
    }

    // Only updates state
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentStep.id]: value
      }
    }));

    // Logic for Step 1 (Auto Advance)
    if (currentStep.id === 1) {
        setTimeout(() => {
            performNextStep();
        }, 150); // Small delay for tactile feedback
    }
  };

  const nextStep = () => {
    if (state.currentStepIndex < STEPS.length - 1) {
      setState((prev) => ({
        ...prev,
        currentStepIndex: prev.currentStepIndex + 1
      }));
    } else {
      // Quiz Completed
    }
  };

  const prevStep = () => {
    if (state.currentStepIndex > 0) {
      setState((prev) => ({
        ...prev,
        currentStepIndex: prev.currentStepIndex - 1
      }));
    }
  };

  const handleEmailSubmit = (email: string) => {
    nextStep(); // Assuming email capture might be before sales, or we replaced it. If replacing, this might be unused.
  };

  const handleCheckout = () => {
      // Capture all URL parameters (UTMs and others)
      let currentParams = window.location.search;
      
      // If Utmify is present, it might have more up-to-date or persisted UTMs
      if ((window as any).utmify && typeof (window as any).utmify.getUtms === 'function') {
          const utms = (window as any).utmify.getUtms();
          if (utms) {
              const searchParams = new URLSearchParams(currentParams);
              const utmParams = new URLSearchParams(utms);
              utmParams.forEach((value, key) => {
                  searchParams.set(key, value);
              });
              currentParams = '?' + searchParams.toString();
          }
      }
      
      if (currentParams && currentParams !== '?') {
          // Check if CHECKOUT_URL already has parameters
          const separator = CHECKOUT_URL.includes('?') ? '&' : '?';
          // Remove the leading '?' from currentParams if it exists
          const cleanParams = currentParams.startsWith('?') ? currentParams.substring(1) : currentParams;
          
          window.location.href = `${CHECKOUT_URL}${separator}${cleanParams}`;
      } else {
          window.location.href = CHECKOUT_URL;
      }
  };

  // Check if current step has an answer selected
  const currentAnswer = state.answers[currentStep.id];
  const isSelectionMade = currentAnswer !== undefined && currentAnswer !== null;

  // Temporary helper to identify sections based on ID ranges in constants.ts
  const getSectionInfo = (id: number) => {
    if (id <= 2) return { id: 1, name: "Segmentação" };
    if (id <= 8) return { id: 2, name: "Sintomas" };
    if (id <= 14 || id === 101) return { id: 3, name: "Saúde" }; // ID 101 included in S3
    if (id <= 20) return { id: 4, name: "Performance" };
    if (id <= 29) return { id: 5, name: "Estilo de Vida" };
    return { id: 6, name: "Transição" };
  };

  const sectionInfo = getSectionInfo(currentStep.id);

  // Special content for Step 1 (Home / Landing)
  const renderStep1Header = () => (
    <div className="flex flex-col animate-fade-in w-full">
       {/* Logo for Step 1 - Static, Large, No Border */}
       <div className="flex justify-center mb-4 mt-2">
         <img 
           src="https://imgur.com/XNyqEdS.png" 
           alt="Dr. Kegel Logo" 
           className="w-48 object-contain" 
         />
       </div>

       {/* Headline */}
       <h1 className="text-[28px] font-bold text-center text-gray-900 mb-6 leading-tight">
         Receba seu Plano de<br/>
         <span className="text-[#FF5722]">Saúde Sexual</span>
       </h1>

       {/* Hero Image - Bleeding to edges */}
       <div className="-mx-6 mb-4">
         <img 
           src="https://imgur.com/V0izdqS.png" 
           alt="Homens" 
           className="w-full h-auto object-cover"
         />
       </div>

       {/* Trust Badges - Bleeding to edges, Static */}
       <div className="-mx-6 mb-8">
         <img 
           src="https://imgur.com/9ZXkqUe.png" 
           alt="Selos de Segurança" 
           className="w-full h-auto object-contain"
         />
       </div>
    </div>
  );

  const renderContent = () => {
    switch (currentStep.type) {
      case StepType.SINGLE_CHOICE:
        return (
          <SingleChoice 
            title={currentStep.title} 
            subtitle={currentStep.subtitle}
            options={currentStep.options} 
            selectedValue={currentAnswer}
            onSelect={handleAnswer}
            header={currentStep.id === 1 ? renderStep1Header() : undefined}
            variant={currentStep.id === 1 ? 'grid' : 'list'}
          />
        );
      case StepType.SCALE:
        return (
          <ScaleRating 
            title={currentStep.title}
            minLabel={currentStep.minLabel}
            maxLabel={currentStep.maxLabel}
            selectedValue={currentAnswer}
            onSelect={handleAnswer}
          />
        );
      case StepType.INFO:
        // DYNAMIC LOGIC FOR STEP 7
        if (currentStep.id === 7) {
            const goal = state.answers[2]; // 'erection', 'control', or 'both'
            const isErectionFocus = goal === 'erection';

            // Define content based on user choice
            const dynamicImage = isErectionFocus
                ? "https://i.postimg.cc/sfpfG4jk/erecao-1gif(1)-(1).gif"
                : "https://i.postimg.cc/SKWCvz7x/gif_1_REDUZIDO.gif"; // UPDATED LINK

            const dynamicTitle = isErectionFocus ? (
                <span>
                    A <span className="text-white underline decoration-white decoration-2 underline-offset-4">Qualidade da Ereção</span> depende da força dos músculos do <span className="text-green-500 font-bold">Assoalho Pélvico (PF)</span>
                </span>
            ) : (
                <span>
                    A habilidade de <span className="text-white underline decoration-white decoration-2 underline-offset-4">controlar a ejaculação</span> depende da força dos músculos do <span className="text-green-500 font-bold">Assoalho Pélvico (PF)</span>
                </span>
            );

            const dynamicDescription = isErectionFocus 
                ? "Músculos PF mais fortes ajudam a reter mais sangue, levando a ereções mais duras e duradouras."
                : "Músculos PF mais fortes permitem controlar melhor o reflexo ejaculatório e durar mais.";

            return (
                <InfoScreen
                    title={dynamicTitle}
                    description={dynamicDescription}
                    image={dynamicImage}
                    buttonText={currentStep.buttonText}
                    onNext={nextStep}
                    isDarkMode={true}
                    fullWidthImage={true}
                />
            );
        }

        // SPECIAL RENDER FOR STEP 10 (Scientific Fact)
        if (currentStep.id === 10) {
            return <ScientificFact onNext={nextStep} />;
        }

        // SPECIAL RENDER FOR STEP 16 (Health Analysis Transition)
        if (currentStep.id === 16) {
            return <HealthAnalysisTransition onNext={nextStep} />;
        }

        // SPECIAL RENDER FOR STEP 27 (Protocol Summary / Tactical Panel)
        if (currentStep.id === 27) {
            return <ProtocolSummary onNext={nextStep} />;
        }

        // Standard Info Screen
        return (
          <InfoScreen
            title={currentStep.title}
            description={currentStep.description}
            image={currentStep.image}
            buttonText={currentStep.buttonText}
            onNext={nextStep}
            isDarkMode={true}
          />
        );
       
      case StepType.DYNAMIC_SOCIAL:
         return <DynamicSocialProof onNext={nextStep} />;

       case StepType.CONSENT:
         // SPECIAL RENDER FOR STEP 30 (Diagnostic Dashboard)
         if (currentStep.id === 30) {
             return <DiagnosticDashboard onNext={nextStep} />;
         }
         
        return (
             <InfoScreen
                title={currentStep.title}
                description={currentStep.description}
                buttonText={currentStep.buttonText}
                onNext={nextStep}
                isDarkMode={false}
             />
        )
      case StepType.LOADING:
        return <LoadingAnalysis onComplete={nextStep} />;
      
      case StepType.SOCIAL_PROOF:
        // SPECIAL RENDER FOR STEP 32 (Wall of Fame)
        if (currentStep.id === 32) {
             return <WallOfFame onNext={nextStep} onBack={prevStep} />;
        }
        return (
          <InfoScreen
            title={currentStep.title}
            description={currentStep.description}
            image={currentStep.image}
            buttonText={currentStep.buttonText}
            onNext={nextStep}
            isDarkMode={false}
          />
        );
      
      case StepType.EMAIL:
        return <EmailCapture onSubmit={handleEmailSubmit} />;

      case StepType.SALES:
        return <SalesPage onCheckout={handleCheckout} />;
      
      default:
        return <div>Unknown Step Type</div>;
    }
  };

  // Determine if we need the global navigation footer
  // Hide footer on Step 1, Info screens, Loader, and SALES PAGE
  const showFooter = [StepType.SINGLE_CHOICE, StepType.SCALE].includes(currentStep.type) && currentStep.id !== 1;
  const isFullScreenLoader = currentStep.type === StepType.LOADING;
  const isSalesPage = currentStep.type === StepType.SALES;
  
  // Logic to show global fixed header: Not on loader, Not on Step 1, NOT IN DARK MODE, and NOT ON SALES PAGE
  const showGlobalHeader = !isFullScreenLoader && currentStep.id !== 1 && !isDarkMode && !isSalesPage;

  // Logic to show progress bar: Not on loader, Not on Step 1, Not on Sales Page
  const showProgressBar = !isFullScreenLoader && currentStep.id !== 1 && !isSalesPage;

  // LAYOUT LOGIC UPDATE:
  // If global header is shown (Fixed), we need to push the content down.
  // ProgressBar is now STATIC.
  // So: Header(Fixed) -> Spacer/Margin -> ProgressBar(Static) -> Main Content
  const progressBarClass = showGlobalHeader ? 'mt-20' : '';

  // Main Padding Logic:
  // If Step 1: pt-6 (Standard)
  // If Loader: p-0
  // If Sales Page: p-0 (it has its own structure)
  const mainPadding = isFullScreenLoader || isSalesPage
    ? 'p-0' 
    : (currentStep.id === 1 ? 'pt-6' : 'pt-4'); 

  // Main Width Constraint: Sales Page might want full width or standard width
  // For Sales Page, we keep standard max-w-lg but handle background
  const mainContainerClasses = `flex-grow flex flex-col items-center justify-center p-6 pb-10 max-w-lg mx-auto w-full transition-all duration-500 ${mainPadding}`;

  return (
    <div 
      className="min-h-screen flex flex-col font-sans transition-colors duration-700 ease-in-out"
      style={{ backgroundColor: backgroundColor, color: isDarkMode ? 'white' : '#111827' }}
    >
      {/* Global Fixed Header (Logo) - HIDDEN ON STEP 1 AND DARK MODE */}
      {showGlobalHeader && (
        <header 
          className="fixed top-0 left-0 w-full h-20 bg-white z-[60] flex items-center justify-center transition-colors duration-500 shadow-sm"
        >
             <img 
               src="https://imgur.com/XNyqEdS.png" 
               alt="Dr. Kegel Logo" 
               className="w-36 object-contain" 
             />
        </header>
      )}

      {/* Progress Bar - Static Positioning in Flow */}
      {showProgressBar && (
        <div className={progressBarClass}>
            <ProgressBar 
            currentStep={visibleProgressStep} 
            totalSteps={STEPS.length} 
            isDarkMode={isDarkMode}
            bgColor={backgroundColor}
            />
        </div>
      )}
      
      <main className={mainContainerClasses}>
        {renderContent()}
      </main>

      {/* Navigation Footer */}
      {showFooter && (
        <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 z-50 animate-slide-up">
          <div className="max-w-lg mx-auto flex justify-between items-center gap-4">
            <button
              onClick={() => prevStep()}
              disabled={state.currentStepIndex === 0}
              className={`px-6 py-3 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors ${
                state.currentStepIndex === 0 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Voltar</span>
            </button>

            <button
              onClick={() => nextStep()}
              disabled={!isSelectionMade}
              className={`flex-1 px-8 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition-all duration-200 ${
                isSelectionMade
                  ? 'bg-black text-white shadow-lg transform active:scale-95 hover:bg-gray-900'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-70'
              }`}
            >
              Avançar
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Standard Footer (Copyright) - hide if nav footer is present to avoid clutter. Also hide on SalesPage if desired, but copyright is usually fine there. */}
      {!showFooter && !isSalesPage && (
        <footer className={`p-4 text-center text-xs transition-colors duration-500 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`}>
            <p>&copy; 2024 Protocolo Dr. Kegel. Todos os direitos reservados.</p>
        </footer>
      )}
    </div>
  );
}

export default App;