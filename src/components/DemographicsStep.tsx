import React from 'react';
import { Demographics, SchoolLevel, AgeGroup, Gender, Region, REGIONS } from '../types';
import { Sparkles, ArrowRight, Compass, User, MapPin, GraduationCap, Calendar, Waves } from 'lucide-react';

interface DemographicsStepProps {
  demographics: Demographics;
  onChangeDemographics: (updated: Demographics) => void;
  onNext: () => void;
  onDirectStats: () => void;
}

const SCHOOL_LEVELS: { label: SchoolLevel; icon: string; desc: string }[] = [
  { label: '초등', icon: '🐬', desc: '초등학교 학생' },
  { label: '중등', icon: '🏄‍♂️', desc: '중학교 학생' },
  { label: '고등', icon: '⛵', desc: '고등학교 학생' },
  { label: '대학 및 일반', icon: '🎓', desc: '대학생, 연구원, 일반 시민' }
];

const AGE_GROUPS: AgeGroup[] = [
  '10대 미만', '10대 초반', '10대 후반', '20대', '30대', '40대', '50대 이상'
];

const GENDERS: Gender[] = ['남성', '여성'];

export const DemographicsStep: React.FC<DemographicsStepProps> = ({
  demographics,
  onChangeDemographics,
  onNext,
  onDirectStats
}) => {
  const isComplete = demographics.schoolLevel && demographics.ageGroup && demographics.gender && demographics.region;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-12">
      
      {/* Hero Welcome Card */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#76D7EA] shadow-[8px_8px_0_rgba(0,96,100,0.1)] relative overflow-hidden text-slate-800">
        <div className="absolute -right-6 -top-6 w-36 h-36 bg-[#FFF9C4]/60 rounded-full blur-xl pointer-events-none"></div>
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#E0F2F1] text-[#00695C] px-3.5 py-1 rounded-full text-xs font-bold italic border border-[#B2DFDB] shadow-xs">
            <Sparkles className="w-4 h-4 text-[#FBC02D] animate-spin" />
            <span>여름 해변 테마 AI 윤리 MBTI 시뮬레이터</span>
          </div>
          <h1 className="font-black text-3xl sm:text-4xl text-[#006064] leading-tight font-jua">
            반가워요! 당신의 AI 윤리 성향을 <br className="hidden sm:inline" />
            <span className="text-[#FF8A80] underline decoration-[#FFD54F] decoration-wavy">여름 바다 캐릭터</span>로 알아볼까요? 🏖️
          </h1>
          <p className="text-sm font-sans text-slate-600 max-w-2xl leading-relaxed">
            자율주행, AI 의료, 딥페이크 등 흥미진진한 8가지 해변 AI 윤리 딜레마를 풀고, 
            공리주의·의무론·정의론 기반 나의 AI 윤리 MBTI 유전자와 해변 수호자 캐릭터를 진단해 보세요!
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={onDirectStats}
              className="px-4 py-2 bg-[#B2EBF2] text-[#006064] font-bold rounded-full border-b-4 border-[#4DD0E1] text-xs flex items-center gap-1.5 hover:bg-[#80DEEA] transition-all"
            >
              <span>📊 퀴즈 없이 바로 통계보기</span>
            </button>
          </div>
        </div>
      </div>

      {/* Demographics Selection Form */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#4DD0E1] shadow-[8px_8px_0_rgba(0,96,100,0.1)] space-y-7">
        
        <div className="border-b-2 border-[#B2EBF2] pb-4 flex items-center justify-between">
          <h2 className="font-black text-2xl text-[#006064] flex items-center gap-2 font-jua">
            <Compass className="w-6 h-6 text-[#00897B]" />
            STEP 1: 참가자 정보 입력
          </h2>
          <span className="text-xs text-slate-500 font-sans">
            * 통계 분석 및 세대별 윤리 성향 비교용 데이터로 활용됩니다.
          </span>
        </div>

        {/* 1. School Level */}
        <div className="space-y-3">
          <label className="font-black text-base text-[#006064] flex items-center gap-2 font-jua">
            <GraduationCap className="w-5 h-5 text-[#00897B]" />
            1. 학교급 / 구분 선택
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SCHOOL_LEVELS.map((item) => {
              const isSelected = demographics.schoolLevel === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onChangeDemographics({ ...demographics, schoolLevel: item.label })}
                  className={`p-3.5 rounded-2xl border-4 text-left transition-all duration-200 flex flex-col items-center text-center gap-1.5 shadow-sm ${
                    isSelected
                      ? 'border-[#00897B] bg-[#E0F2F1] text-[#004D40] font-black scale-[1.02]'
                      : 'border-[#B2EBF2] bg-white hover:border-[#4DD0E1] hover:bg-[#E0F7FA]/50 text-slate-700'
                  }`}
                >
                  <span className="text-3xl">{item.icon}</span>
                  <span className="font-black text-base font-jua">{item.label}</span>
                  <span className="text-[11px] font-sans text-slate-500">{item.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Age Group */}
        <div className="space-y-3">
          <label className="font-black text-base text-[#006064] flex items-center gap-2 font-jua">
            <Calendar className="w-5 h-5 text-[#FF7043]" />
            2. 연령대 선택
          </label>
          <div className="flex flex-wrap gap-2">
            {AGE_GROUPS.map((age) => {
              const isSelected = demographics.ageGroup === age;
              return (
                <button
                  key={age}
                  type="button"
                  onClick={() => onChangeDemographics({ ...demographics, ageGroup: age })}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all border-b-4 ${
                    isSelected
                      ? 'bg-[#FFD54F] text-[#5D4037] border-[#FBC02D] scale-105 shadow-xs'
                      : 'bg-[#FFF9C4]/80 text-slate-700 border-[#FBC02D]/40 hover:bg-[#FFF9C4]'
                  }`}
                >
                  {age}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Gender */}
        <div className="space-y-3">
          <label className="font-black text-base text-[#006064] flex items-center gap-2 font-jua">
            <User className="w-5 h-5 text-[#4FC3F7]" />
            3. 성별 선택
          </label>
          <div className="flex flex-wrap gap-2">
            {GENDERS.map((g) => {
              const isSelected = demographics.gender === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => onChangeDemographics({ ...demographics, gender: g })}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all border-b-4 ${
                    isSelected
                      ? 'bg-[#4FC3F7] text-white border-[#0288D1] scale-105 shadow-xs'
                      : 'bg-sky-50 text-slate-700 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Region */}
        <div className="space-y-3">
          <label className="font-black text-base text-[#006064] flex items-center gap-2 font-jua">
            <MapPin className="w-5 h-5 text-[#FF8A80]" />
            4. 거주 지역 (17개 시도/권역)
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-2">
            {REGIONS.map((r) => {
              const isSelected = demographics.region === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChangeDemographics({ ...demographics, region: r })}
                  className={`py-2 px-2 rounded-xl text-xs font-bold text-center transition-all border-b-2 ${
                    isSelected
                      ? 'bg-[#FF8A80] text-white border-[#E57373] scale-105 shadow-xs'
                      : 'bg-rose-50/60 text-slate-700 border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        {/* Next Button */}
        <div className="pt-4 flex justify-end">
          <button
            type="button"
            onClick={onNext}
            disabled={!isComplete}
            className={`btn-pop-coral px-8 py-3.5 rounded-full text-base font-black flex items-center gap-2 shadow-[0_4px_0_#D32F2F] transition-all font-jua ${
              !isComplete ? 'opacity-50 cursor-not-allowed grayscale' : 'hover:scale-105'
            }`}
          >
            <span>시작하기! AI 윤리 딜레마 퀴즈 풀기 🌊</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};
