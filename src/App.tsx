import React, { useState, useEffect } from 'react';
import { 
  Demographics, 
  UserAnswer, 
  SurveyResponse, 
  MBTIResultType, 
  Dilemma 
} from './types';
import { DEFAULT_DILEMMAS } from './data/dilemmas';
import { MBTI_CHARACTERS } from './data/mbtiCharacters';
import { 
  submitSurveyResponse, 
  fetchAllResponses, 
  fetchDilemmasFromSupabase,
  getSavedSupabaseConfig
} from './lib/supabase';

import { Header } from './components/Header';
import { SupabaseModal } from './components/SupabaseModal';
import { DemographicsStep } from './components/DemographicsStep';
import { QuizStep } from './components/QuizStep';
import { ResultStep } from './components/ResultStep';
import { AdminStatsStep } from './components/AdminStatsStep';

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSupabaseModalOpen, setIsSupabaseModalOpen] = useState<boolean>(false);
  const [isConnectedSupabase, setIsConnectedSupabase] = useState<boolean>(false);

  // Demographics State
  const [demographics, setDemographics] = useState<Demographics>({
    schoolLevel: '초등',
    ageGroup: '10대 초반',
    gender: '남성',
    region: '서울'
  });

  // Quiz State
  const [dilemmas, setDilemmas] = useState<Dilemma[]>(DEFAULT_DILEMMAS);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  // Responses & Result State
  const [allResponses, setAllResponses] = useState<SurveyResponse[]>([]);
  const [currentResponse, setCurrentResponse] = useState<SurveyResponse | null>(null);

  // Initial Load
  useEffect(() => {
    const cfg = getSavedSupabaseConfig();
    if (cfg.url && cfg.anonKey) {
      setIsConnectedSupabase(true);
    }

    // Load Dilemmas and Responses
    const loadInitialData = async () => {
      const d = await fetchDilemmasFromSupabase();
      setDilemmas(d);
      const res = await fetchAllResponses();
      setAllResponses(res);
    };
    loadInitialData();
  }, []);

  // Update answer selection
  const handleSelectOption = (
    dilemmaId: number, 
    selectedOption: 'A' | 'B', 
    subjectiveReason?: string
  ) => {
    const dilemma = dilemmas.find((d) => d.id === dilemmaId);
    if (!dilemma) return;

    const chosenOption = selectedOption === 'A' ? dilemma.optionA : dilemma.optionB;

    const newAnswer: UserAnswer = {
      dilemmaId,
      selectedOption,
      dimensionValue: chosenOption.dimensionValue,
      subjectiveReason
    };

    setUserAnswers((prev) => {
      const filtered = prev.filter((a) => a.dilemmaId !== dilemmaId);
      return [...filtered, newAnswer];
    });
  };

  // MBTI Score Calculation
  const calculateResult = (): SurveyResponse => {
    const dimensionScores = { U: 0, D: 0, J: 0, C: 0, A: 0, S: 0, T: 0, P: 0 };

    userAnswers.forEach((ans) => {
      const val = ans.dimensionValue as keyof typeof dimensionScores;
      if (dimensionScores[val] !== undefined) {
        dimensionScores[val] += 1;
      }
    });

    // Formulate 4-Letter Code
    const letter1 = dimensionScores.U >= dimensionScores.D ? 'U' : 'D';
    const letter2 = dimensionScores.J >= dimensionScores.C ? 'J' : 'C';
    const letter3 = dimensionScores.A >= dimensionScores.S ? 'A' : 'S';
    const letter4 = dimensionScores.T >= dimensionScores.P ? 'T' : 'P';

    const mbtiType = `${letter1}${letter2}${letter3}${letter4}` as MBTIResultType;
    const char = MBTI_CHARACTERS[mbtiType] || MBTI_CHARACTERS.UJAT;

    const response: SurveyResponse = {
      id: 'res-' + Date.now(),
      created_at: new Date().toISOString(),
      demographics,
      answers: userAnswers,
      mbtiType,
      mbtiCharacterName: char.characterName,
      dimensionScores
    };

    return response;
  };

  // Finish Quiz and Save
  const handleFinishQuiz = async () => {
    const finalResponse = calculateResult();
    setCurrentResponse(finalResponse);
    
    // Save to local & Supabase
    await submitSurveyResponse(finalResponse);

    // Refresh all responses list
    const updatedResponses = await fetchAllResponses();
    setAllResponses(updatedResponses);

    // Jump to Result Step (STEP 3)
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Restart Quiz
  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setCurrentResponse(null);
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#E0F7FA] text-[#006064] flex flex-col font-sans relative overflow-x-hidden selection:bg-[#B2EBF2] selection:text-[#006064]">
      
      {/* Decorative Beach & Sun Background Glows */}
      <div className="fixed bottom-0 left-0 right-0 h-[120px] bg-[#F4E1D2] pointer-events-none z-0 flex items-end opacity-90">
        <div className="w-full h-8 bg-[#E9D1BC]"></div>
      </div>
      <div className="fixed bottom-12 right-10 w-32 h-32 bg-[#FFD54F] rounded-full opacity-50 blur-2xl pointer-events-none z-0 animate-pulse-glow"></div>
      <div className="fixed top-12 left-10 w-28 h-28 bg-white/50 rounded-full blur-xl pointer-events-none z-0"></div>

      {/* Header Bar */}
      <Header
        currentStep={currentStep}
        onNavigateStep={(step) => {
          setCurrentStep(step);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSupabaseModal={() => setIsSupabaseModalOpen(true)}
        isConnectedSupabase={isConnectedSupabase}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 z-10 relative">
        
        {/* STEP 1: Demographics Input */}
        {currentStep === 1 && (
          <DemographicsStep
            demographics={demographics}
            onChangeDemographics={setDemographics}
            onNext={() => {
              setCurrentQuestionIndex(0);
              setCurrentStep(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDirectStats={() => {
              setCurrentStep(4);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* STEP 2: Dilemma Quiz */}
        {currentStep === 2 && (
          <QuizStep
            dilemmas={dilemmas}
            currentQuestionIndex={currentQuestionIndex}
            userAnswers={userAnswers}
            onSelectOption={handleSelectOption}
            onPrevQuestion={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
            onNextQuestion={() => setCurrentQuestionIndex((prev) => Math.min(dilemmas.length - 1, prev + 1))}
            onFinishQuiz={handleFinishQuiz}
          />
        )}

        {/* STEP 3: Result Dashboard */}
        {currentStep === 3 && currentResponse && (
          <ResultStep
            currentResponse={currentResponse}
            allResponses={allResponses}
            dilemmas={dilemmas}
            onRestart={handleRestart}
            onGoToStats={() => {
              setCurrentStep(4);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* STEP 4: Admin & Direct Stats View */}
        {currentStep === 4 && (
          <AdminStatsStep
            responses={allResponses}
            dilemmas={dilemmas}
            onStartQuiz={handleRestart}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="h-14 bg-[#006064] text-white px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-medium z-10 space-y-1 sm:space-y-0 border-t-4 border-[#76D7EA]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#FFD54F]">🏖️ AI Ethics Lab</span>
          <span className="opacity-80">Summer Special Edition © 2026</span>
        </div>
        <div className="flex items-center gap-4 text-teal-100">
          <span>참여자: <strong className="text-[#FFD54F]">{allResponses.length}명</strong></span>
          <span>Supabase: <strong className={isConnectedSupabase ? "text-emerald-300" : "text-amber-300"}>{isConnectedSupabase ? "Connected ⚡" : "Local Mode"}</strong></span>
        </div>
      </footer>

      {/* Supabase Integration Modal */}
      <SupabaseModal
        isOpen={isSupabaseModalOpen}
        onClose={() => setIsSupabaseModalOpen(false)}
        onConnectionSuccess={() => setIsConnectedSupabase(true)}
      />

    </div>
  );
}
