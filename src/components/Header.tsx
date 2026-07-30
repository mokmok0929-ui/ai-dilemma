import React, { useState } from 'react';
import { oceanAudio } from '../lib/audio';
import { Sparkles, Database, BarChart3, Volume2, VolumeX, Sun, Compass } from 'lucide-react';

interface HeaderProps {
  currentStep: number; // 1: Demographics, 2: Quiz, 3: Result, 4: Admin Stats
  onNavigateStep: (step: number) => void;
  onOpenSupabaseModal: () => void;
  isConnectedSupabase: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentStep,
  onNavigateStep,
  onOpenSupabaseModal,
  isConnectedSupabase
}) => {
  const [isAudioOn, setIsAudioOn] = useState(false);

  const toggleAudio = () => {
    const newState = oceanAudio.toggle();
    setIsAudioOn(newState);
  };

  return (
    <header className="relative z-30 bg-white/85 backdrop-blur-md border-b-4 border-[#76D7EA] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div 
          onClick={() => onNavigateStep(1)} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-[#FF8A80] rounded-lg flex items-center justify-center text-white text-2xl shadow-[0_4px_0_#D32F2F] transform group-hover:scale-105 transition-transform duration-200">
            🏖️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-[#006064] tracking-tight font-jua">
                AI 윤리 해변 시뮬레이터 <span className="text-[#FF8A80] text-sm font-bold">v1.0</span>
              </h1>
            </div>
            <p className="text-xs text-teal-700 font-sans hidden sm:block">
              초·중·고·일반을 위한 AI 딜레마 진단 & 윤리 나침반
            </p>
          </div>
        </div>

        {/* Header Action Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          
          {/* Audio Wave Toggle */}
          <button
            onClick={toggleAudio}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 ${
              isAudioOn 
                ? 'bg-[#FF8A80] text-white border-b-4 border-[#E57373] animate-pulse' 
                : 'bg-slate-100 text-[#006064] border-b-4 border-slate-300 hover:bg-slate-200'
            }`}
            title="바다 파도 소리 효과음 토글"
          >
            {isAudioOn ? <Volume2 className="w-4 h-4 text-white" /> : <VolumeX className="w-4 h-4 text-[#006064]" />}
            <span>{isAudioOn ? '파도 소리 ON 🌊' : '파도 소리 OFF'}</span>
          </button>

          {/* Supabase Integration Button */}
          <button
            onClick={onOpenSupabaseModal}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 border-b-4 ${
              isConnectedSupabase
                ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                : 'bg-[#B2EBF2] text-[#006064] border-[#4DD0E1] hover:bg-[#80DEEA]'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>{isConnectedSupabase ? '⚡ Supabase 연동됨' : '⚡ Supabase 연동'}</span>
          </button>

          {/* Direct Admin & Stats View Button (STEP 4) */}
          <button
            onClick={() => onNavigateStep(4)}
            className="px-4 py-1.5 bg-[#FF8A80] text-white text-xs font-bold rounded-full border-b-4 border-[#E57373] hover:bg-[#FF7364] flex items-center gap-1.5 shadow-sm transition-all"
          >
            <BarChart3 className="w-4 h-4" />
            <span>📊 실시간 통계</span>
          </button>
        </div>

      </div>

      {/* Step Navigation Pill Bar */}
      <div className="bg-[#E0F7FA]/90 border-t border-[#76D7EA]/40 px-4 py-2">
        <div className="max-w-3xl mx-auto flex items-center justify-between text-xs font-jua">
          
          <button 
            onClick={() => onNavigateStep(1)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full border-b-2 transition-all ${
              currentStep === 1 
                ? 'bg-[#B2EBF2] text-[#006064] font-bold border-[#4DD0E1] shadow-xs' 
                : 'text-[#006064]/70 hover:text-[#006064] border-transparent'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-[#006064]/10 text-[#006064] flex items-center justify-center text-[10px]">1</span>
            <span>참가자 정보</span>
          </button>

          <span className="text-[#4DD0E1]">➔</span>

          <button 
            onClick={() => currentStep >= 2 && onNavigateStep(2)}
            disabled={currentStep < 2}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full border-b-2 transition-all ${
              currentStep === 2 
                ? 'bg-[#B2EBF2] text-[#006064] font-bold border-[#4DD0E1] shadow-xs' 
                : 'text-[#006064]/70 hover:text-[#006064] border-transparent disabled:opacity-40'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-[#006064]/10 text-[#006064] flex items-center justify-center text-[10px]">2</span>
            <span>딜레마 퀴즈</span>
          </button>

          <span className="text-[#4DD0E1]">➔</span>

          <button 
            onClick={() => currentStep >= 3 && onNavigateStep(3)}
            disabled={currentStep < 3}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full border-b-2 transition-all ${
              currentStep === 3 
                ? 'bg-[#B2EBF2] text-[#006064] font-bold border-[#4DD0E1] shadow-xs' 
                : 'text-[#006064]/70 hover:text-[#006064] border-transparent disabled:opacity-40'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-[#006064]/10 text-[#006064] flex items-center justify-center text-[10px]">3</span>
            <span>MBTI 대시보드</span>
          </button>

          <span className="text-[#4DD0E1]">➔</span>

          <button 
            onClick={() => onNavigateStep(4)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full border-b-2 transition-all ${
              currentStep === 4 
                ? 'bg-[#B2EBF2] text-[#006064] font-bold border-[#4DD0E1] shadow-xs' 
                : 'text-[#006064]/70 hover:text-[#006064] border-transparent'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-[#006064]/10 text-[#006064] flex items-center justify-center text-[10px]">4</span>
            <span>통계 & 피드</span>
          </button>

        </div>
      </div>
    </header>
  );
};
