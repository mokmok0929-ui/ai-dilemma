import React, { useEffect } from 'react';
import { SurveyResponse, Dilemma } from '../types';
import { MBTI_CHARACTERS } from '../data/mbtiCharacters';
import confetti from 'canvas-confetti';
import { 
  Chart as ChartJS, 
  RadialLinearScale, 
  PointElement, 
  LineElement, 
  Filler, 
  Tooltip, 
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from 'chart.js';
import { Radar, Bar } from 'react-chartjs-2';
import { Sparkles, Share2, RefreshCw, BookOpen, Trophy, Award, Heart, Shield, Compass, CheckCircle2, Users } from 'lucide-react';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

interface ResultStepProps {
  currentResponse: SurveyResponse;
  allResponses: SurveyResponse[];
  dilemmas: Dilemma[];
  onRestart: () => void;
  onGoToStats: () => void;
}

export const ResultStep: React.FC<ResultStepProps> = ({
  currentResponse,
  allResponses,
  dilemmas,
  onRestart,
  onGoToStats
}) => {
  const character = MBTI_CHARACTERS[currentResponse.mbtiType] || MBTI_CHARACTERS.UJAT;

  // Trigger celebration confetti on view load!
  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // ignore
    }
  }, []);

  // Calculate dimension ratios
  const scores = currentResponse.dimensionScores;
  const totalQuestions = currentResponse.answers.length || 1;

  // Average dimension scores across all responses for comparison
  const avgScores = { U: 0, D: 0, J: 0, C: 0, A: 0, S: 0, T: 0, P: 0 };
  if (allResponses.length > 0) {
    allResponses.forEach((res) => {
      Object.keys(avgScores).forEach((k) => {
        const key = k as keyof typeof avgScores;
        avgScores[key] += (res.dimensionScores?.[key] || 0) / allResponses.length;
      });
    });
  }

  // Radar Chart Data for Ethics Dimensions
  const radarData = {
    labels: [
      '공리주의 (U)', '의무론 (D)', 
      '정의론 (J)', '배려윤리 (C)', 
      '자율성 (A)', '안전통제 (S)', 
      '투명성 (T)', '실용보안 (P)'
    ],
    datasets: [
      {
        label: '나의 윤리 가치관',
        data: [
          scores.U, scores.D, 
          scores.J, scores.C, 
          scores.A, scores.S, 
          scores.T, scores.P
        ],
        backgroundColor: 'rgba(16, 185, 129, 0.25)',
        borderColor: '#059669',
        borderWidth: 2.5,
        pointBackgroundColor: '#047857',
      },
      {
        label: '전체 참가자 평균',
        data: [
          avgScores.U, avgScores.D, 
          avgScores.J, avgScores.C, 
          avgScores.A, avgScores.S, 
          avgScores.T, avgScores.P
        ],
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        borderColor: '#D97706',
        borderWidth: 2,
        borderDash: [4, 4],
        pointBackgroundColor: '#B45309',
      }
    ]
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: { color: 'rgba(0,0,0,0.1)' },
        grid: { color: 'rgba(0,0,0,0.08)' },
        pointLabels: {
          font: { family: 'Jua', size: 12 },
          color: '#0f766e'
        },
        ticks: { display: false }
      }
    },
    plugins: {
      legend: {
        labels: { font: { family: 'Jua', size: 12 } }
      }
    }
  };

  // Copy result share link
  const handleCopyShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('🏖️ 링크가 복사되었습니다! 친구들과 나의 AI 윤리 해변 캐릭터를 공유해 보세요.');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
      
      {/* STEP 3 Header Notification */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#FFF9C4] text-[#5D4037] font-bold text-xs rounded-full border border-[#FBC02D] shadow-2xs font-jua">
          <Sparkles className="w-4 h-4 text-[#FBC02D] animate-spin" />
          <span>진단 완료! 당신의 AI 윤리 해변 캐릭터 카드</span>
        </div>
        <h1 className="font-black text-3xl sm:text-4xl text-[#006064] font-jua">
          인공지능 윤리 나침반 진단 결과 ⛵
        </h1>
      </div>

      {/* Main Character Result Card */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#76D7EA] shadow-[8px_8px_0_rgba(0,96,100,0.12)] text-slate-900 relative overflow-hidden space-y-6">
        
        {/* Character Top Badge & Name */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b-2 border-[#B2EBF2] pb-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FFF9C4] flex items-center justify-center text-5xl sm:text-6xl border-4 border-dashed border-[#FBC02D] shrink-0 animate-float-soft relative overflow-hidden">
              {character.emoji}
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full font-bold text-xs bg-[#E0F2F1] text-[#00695C] border border-[#B2DFDB] mb-1.5 font-jua">
                {character.subtitle}
              </span>
              <h2 className="font-black text-3xl sm:text-4xl text-[#004D40] tracking-tight font-jua">
                {character.characterName}
              </h2>
              <p className="font-bold text-base text-[#006064] opacity-90 mt-0.5 font-jua">
                {character.title}
              </p>
            </div>
          </div>

          <div className="bg-[#E0F7FA] rounded-2xl p-3 px-5 border-2 border-[#4DD0E1] text-center font-jua">
            <span className="text-xs text-[#006064] block font-bold">커스텀 MBTI 코드</span>
            <span className="text-2xl text-[#004D40] font-black tracking-wider">{character.type}</span>
          </div>
        </div>

        {/* Catchphrase Box */}
        <div className="bg-[#FFF9C4]/80 rounded-2xl p-4 sm:p-5 border-2 border-[#FBC02D] text-[#5D4037] font-black text-lg text-center leading-relaxed font-jua">
          "{character.catchphrase}"
        </div>

        {/* Character Description */}
        <div className="bg-[#E0F7FA]/40 rounded-2xl p-5 border-2 border-[#76D7EA]/60 text-slate-800 font-sans text-sm sm:text-base leading-relaxed space-y-2">
          <h3 className="font-black text-base text-[#006064] flex items-center gap-1.5 font-jua">
            <Compass className="w-5 h-5 text-[#00897B]" />
            성향 및 윤리적 정체성 분석
          </h3>
          <p className="text-slate-700">{character.description}</p>
        </div>

        {/* Strengths & Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Strengths */}
          <div className="bg-emerald-50/80 rounded-2xl p-4 border-2 border-emerald-200 space-y-2">
            <h4 className="font-black text-sm text-[#004D40] flex items-center gap-1.5 font-jua">
              <Trophy className="w-4 h-4 text-[#00897B]" />
              당신의 윤리적 강점 💪
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm font-sans text-slate-700">
              {character.strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-[#00897B] font-bold">•</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ethics Tips */}
          <div className="bg-amber-50/80 rounded-2xl p-4 border-2 border-amber-200 space-y-2">
            <h4 className="font-black text-sm text-[#5D4037] flex items-center gap-1.5 font-jua">
              <Award className="w-4 h-4 text-[#FBC02D]" />
              성장을 위한 윤리 가이드 팁 💡
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm font-sans text-slate-700">
              {character.ethicsTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-[#FBC02D] font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Roles & Beach Buddy */}
        <div className="bg-[#E0F7FA]/60 rounded-2xl p-4 border-2 border-[#76D7EA]/60 space-y-2 font-sans text-xs sm:text-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#76D7EA]/40 pb-2">
            <span className="font-black text-[#006064] flex items-center gap-1 font-jua">
              🎓 추천 AI 시대 진로/역할:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {character.recommendedRoles.map((role, idx) => (
                <span key={idx} className="bg-[#B2EBF2] text-[#006064] px-3 py-0.5 rounded-full font-bold text-xs font-jua">
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-1 flex items-center gap-2">
            <span className="font-black text-[#006064] font-jua">🏖️ 환상의 해변 윤리 메이트:</span>
            <span className="font-bold text-[#004D40] font-jua">{character.beachBuddy}</span>
          </div>
        </div>

      </div>

      {/* Chart.js Radar Comparison Section */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#4DD0E1] shadow-[8px_8px_0_rgba(0,96,100,0.1)] space-y-6">
        <div className="border-b-2 border-[#B2EBF2] pb-3 flex items-center justify-between">
          <div>
            <h2 className="font-black text-2xl text-[#006064] flex items-center gap-2 font-jua">
              <Users className="w-6 h-6 text-[#00897B]" />
              나의 윤리 방사형 차트 vs 전체 평균
            </h2>
            <p className="text-xs text-slate-500 font-sans mt-0.5">
              8가지 윤리 지표(공리·의무·정의·배려·자율·안전·투명·실용)에서의 점수를 비교합니다.
            </p>
          </div>
        </div>

        <div className="h-80 sm:h-96 w-full relative">
          <Radar data={radarData} options={radarOptions} />
        </div>
      </div>

      {/* Detailed Question Review & Ethical Theory Analysis */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#76D7EA] shadow-[8px_8px_0_rgba(0,96,100,0.1)] space-y-6">
        <div className="border-b-2 border-[#B2EBF2] pb-3">
          <h2 className="font-black text-2xl text-[#006064] flex items-center gap-2 font-jua">
            <BookOpen className="w-6 h-6 text-[#00897B]" />
            문항별 내 선택 & AI 윤리 이론 해설
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            내가 내린 결정에 담긴 철학적·윤리적 배경 이론을 복습할 수 있습니다.
          </p>
        </div>

        <div className="space-y-4">
          {dilemmas.map((dilemma, idx) => {
            const userAns = currentResponse.answers.find((a) => a.dilemmaId === dilemma.id);
            const chosenOption = userAns?.selectedOption === 'A' ? dilemma.optionA : userAns?.selectedOption === 'B' ? dilemma.optionB : null;

            return (
              <div key={dilemma.id} className="bg-[#E0F7FA]/40 rounded-2xl p-4 sm:p-5 border-2 border-[#76D7EA]/60 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-black text-sm text-[#006064] bg-[#B2EBF2] px-3 py-0.5 rounded-full border border-[#4DD0E1] font-jua">
                    Q{idx + 1}. {dilemma.category}
                  </span>
                  {chosenOption && (
                    <span className="font-black text-xs bg-[#FFF9C4] text-[#5D4037] px-2.5 py-0.5 rounded-full border border-[#FBC02D] font-jua">
                      내 선택: [{userAns?.selectedOption}] {chosenOption.title} ({chosenOption.theoryTag})
                    </span>
                  )}
                </div>

                <h3 className="font-black text-base text-[#004D40] font-jua">
                  {dilemma.title}
                </h3>

                {userAns?.subjectiveReason && (
                  <div className="bg-white p-2.5 rounded-xl border border-[#FBC02D] text-xs font-sans text-slate-800">
                    <strong className="text-[#E65100] font-jua">✍️ 나의 작성 이유:</strong> "{userAns.subjectiveReason}"
                  </div>
                )}

                <div className="bg-white p-3 rounded-xl border border-[#76D7EA]/60 text-xs font-sans text-slate-600 leading-relaxed">
                  <strong className="text-[#006064] font-jua block mb-1">📘 윤리 이론 학습 노트:</strong>
                  {dilemma.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        <button
          onClick={onRestart}
          className="px-6 py-3 rounded-full font-bold text-sm bg-white text-[#006064] border-b-4 border-slate-300 hover:bg-slate-100 flex items-center gap-2 shadow-2xs font-jua transition-transform hover:scale-105"
        >
          <RefreshCw className="w-4 h-4" />
          <span>다시 진단하기</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleCopyShare}
            className="btn-pop-aqua px-5 py-3 rounded-full text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-[0_4px_0_#4DD0E1] font-jua"
          >
            <Share2 className="w-4 h-4" />
            <span>결과 공유하기</span>
          </button>

          <button
            onClick={onGoToStats}
            className="btn-pop-coral px-6 py-3 rounded-full text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-[0_4px_0_#D32F2F] font-jua"
          >
            <span>📊 전체 참가자 통계 & 주관식 피드 보기</span>
          </button>
        </div>
      </div>

    </div>
  );
};
