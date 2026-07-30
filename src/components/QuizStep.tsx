import React, { useState, useEffect } from 'react';
import { Dilemma, UserAnswer } from '../types';
import { ArrowLeft, ArrowRight, HelpCircle, MessageSquareText, Sparkles, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface QuizStepProps {
  dilemmas: Dilemma[];
  currentQuestionIndex: number;
  userAnswers: UserAnswer[];
  onSelectOption: (dilemmaId: number, selectedOption: 'A' | 'B', subjectiveReason?: string) => void;
  onPrevQuestion: () => void;
  onNextQuestion: () => void;
  onFinishQuiz: () => void;
}

export const QuizStep: React.FC<QuizStepProps> = ({
  dilemmas,
  currentQuestionIndex,
  userAnswers,
  onSelectOption,
  onPrevQuestion,
  onNextQuestion,
  onFinishQuiz
}) => {
  const currentDilemma = dilemmas[currentQuestionIndex];
  const totalQuestions = dilemmas.length;

  // Find existing answer if already selected
  const existingAnswer = userAnswers.find((a) => a.dilemmaId === currentDilemma?.id);
  const [selected, setSelected] = useState<'A' | 'B' | null>(existingAnswer?.selectedOption || null);
  const [reason, setReason] = useState<string>(existingAnswer?.subjectiveReason || '');

  useEffect(() => {
    const ans = userAnswers.find((a) => a.dilemmaId === currentDilemma?.id);
    setSelected(ans?.selectedOption || null);
    setReason(ans?.subjectiveReason || '');
  }, [currentQuestionIndex, currentDilemma, userAnswers]);

  if (!currentDilemma) return null;

  const handlePickOption = (optionKey: 'A' | 'B') => {
    setSelected(optionKey);
    onSelectOption(currentDilemma.id, optionKey, reason);
  };

  const handleReasonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setReason(val);
    if (selected) {
      onSelectOption(currentDilemma.id, selected, val);
    }
  };

  const progressPercent = Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100);
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      
      {/* Progress Header */}
      <div className="bg-white rounded-[24px] p-4 border-4 border-[#76D7EA] shadow-[8px_8px_0_rgba(0,96,100,0.08)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-[#006064] text-white font-black flex items-center justify-center text-sm shadow-[0_3px_0_#004D40] font-jua">
            Q{currentQuestionIndex + 1}
          </span>
          <div>
            <h3 className="font-black text-base text-[#006064] font-jua">
              AI 윤리 딜레마 진단 ({currentQuestionIndex + 1} / {totalQuestions})
            </h3>
            <p className="text-xs text-slate-500 font-sans">{currentDilemma.category}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full sm:w-64 space-y-1">
          <div className="flex justify-between text-[11px] font-bold text-[#006064] font-jua">
            <span>진행률</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full h-3.5 bg-[#E0F7FA] rounded-full overflow-hidden border-2 border-[#76D7EA]">
            <div 
              className="h-full bg-[#FF8A80] transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Dilemma Question Card */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#4DD0E1] shadow-[8px_8px_0_rgba(0,96,100,0.1)] space-y-6 relative overflow-hidden">
        
        {/* Category Badge & Title */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#FFF9C4] text-[#5D4037] font-bold text-xs rounded-full border border-[#FBC02D] shadow-2xs font-jua">
            <Sparkles className="w-3.5 h-3.5 text-[#FBC02D]" />
            <span>{currentDilemma.category}</span>
          </div>
          <h2 className="font-black text-2xl sm:text-3xl text-[#006064] leading-snug font-jua">
            {currentDilemma.title}
          </h2>
        </div>

        {/* Situation Description Box */}
        <div className="bg-[#E0F7FA]/50 rounded-2xl p-4 sm:p-5 border-2 border-[#76D7EA]/60 text-slate-800 font-sans text-sm sm:text-base leading-relaxed">
          <p className="font-medium text-slate-800">{currentDilemma.situation}</p>
        </div>


        {/* Option A and Option B Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          
          {/* OPTION A */}
          <button
            type="button"
            onClick={() => handlePickOption('A')}
            className={`p-5 rounded-[24px] border-4 text-left transition-all duration-200 relative flex flex-col justify-between gap-3 shadow-sm ${
              selected === 'A'
                ? 'bg-[#E0F2F1] border-[#00897B] text-[#004D40] scale-[1.02]'
                : 'bg-white border-[#76D7EA]/60 hover:border-[#4DD0E1] hover:bg-[#E0F7FA]/30 text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center border-2 font-jua ${
                selected === 'A' ? 'bg-[#00897B] text-white border-[#00695C]' : 'bg-[#B2EBF2] text-[#006064] border-[#4DD0E1]'
              }`}>
                A
              </span>
              <span className="text-xs font-bold bg-[#B2EBF2] text-[#006064] px-2.5 py-0.5 rounded-full border border-[#4DD0E1] font-jua">
                {currentDilemma.optionA.theoryTag}
              </span>
            </div>

            <div>
              <h3 className="font-black text-lg text-[#006064] mb-1 font-jua">
                {currentDilemma.optionA.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                {currentDilemma.optionA.description}
              </p>
            </div>

            {selected === 'A' && (
              <div className="flex items-center gap-1 text-xs font-black text-[#00695C] pt-1 font-jua">
                <CheckCircle2 className="w-4 h-4 text-[#00897B]" />
                <span>선택됨</span>
              </div>
            )}
          </button>

          {/* OPTION B */}
          <button
            type="button"
            onClick={() => handlePickOption('B')}
            className={`p-5 rounded-[24px] border-4 text-left transition-all duration-200 relative flex flex-col justify-between gap-3 shadow-sm ${
              selected === 'B'
                ? 'bg-[#FFF3E0] border-[#FF7043] text-[#BF360C] scale-[1.02]'
                : 'bg-white border-[#FFAB91]/60 hover:border-[#FF7043] hover:bg-orange-50/30 text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center border-2 font-jua ${
                selected === 'B' ? 'bg-[#FF7043] text-white border-[#D84315]' : 'bg-[#FFAB91]/40 text-[#BF360C] border-[#FF7043]'
              }`}>
                B
              </span>
              <span className="text-xs font-bold bg-[#FFAB91]/40 text-[#BF360C] px-2.5 py-0.5 rounded-full border border-[#FF7043] font-jua">
                {currentDilemma.optionB.theoryTag}
              </span>
            </div>

            <div>
              <h3 className="font-black text-lg text-[#BF360C] mb-1 font-jua">
                {currentDilemma.optionB.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                {currentDilemma.optionB.description}
              </p>
            </div>

            {selected === 'B' && (
              <div className="flex items-center gap-1 text-xs font-black text-[#D84315] pt-1 font-jua">
                <CheckCircle2 className="w-4 h-4 text-[#FF7043]" />
                <span>선택됨</span>
              </div>
            )}
          </button>

        </div>

        {/* Optional Subjective Reason Text Area */}
        <div className="bg-[#FFF9C4]/60 rounded-2xl p-4 border-2 border-[#FBC02D]/60 space-y-2">
          <label className="font-bold text-sm text-[#5D4037] flex items-center gap-1.5 font-jua">
            <MessageSquareText className="w-4 h-4 text-[#E65100]" />
            선택 이유 적기 (주관식 피드용, 선택사항) ✍️
          </label>
          <textarea
            value={reason}
            onChange={handleReasonChange}
            placeholder="이 선택을 내린 나만의 생각이나 경험, 이유를 자유롭게 적어주세요. (교실 토론 및 통계에 활용됩니다)"
            rows={2}
            className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#FBC02D]/60 bg-white text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#E65100] shadow-2xs resize-none"
          />
        </div>

      </div>

      {/* Navigation Footer Controls */}
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onPrevQuestion}
          disabled={currentQuestionIndex === 0}
          className="px-5 py-2.5 rounded-full text-xs font-bold bg-white text-[#006064] border-b-4 border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 shadow-2xs font-jua"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>이전 문항</span>
        </button>

        {isLastQuestion ? (
          <button
            type="button"
            onClick={onFinishQuiz}
            disabled={!selected}
            className={`btn-pop-coral px-7 py-3 rounded-full text-sm font-black flex items-center gap-2 shadow-[0_4px_0_#D32F2F] font-jua ${
              !selected ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
            }`}
          >
            <span>진단 완료! 나의 MBTI 결과 보기 🏖️</span>
            <Sparkles className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onNextQuestion}
            disabled={!selected}
            className={`btn-pop-emerald px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-[0_4px_0_#00695C] font-jua ${
              !selected ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
            }`}
          >
            <span>다음 문항</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

    </div>
  );
};
