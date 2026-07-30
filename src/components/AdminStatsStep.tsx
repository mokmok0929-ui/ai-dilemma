import React, { useState } from 'react';
import { SurveyResponse, Dilemma, SchoolLevel, AgeGroup } from '../types';
import { MBTI_CHARACTERS } from '../data/mbtiCharacters';
import { 
  Chart as ChartJS, 
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  BarElement 
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { 
  Users, 
  Download, 
  Search, 
  Filter, 
  MessageSquare, 
  BarChart3, 
  PieChart as PieChartIcon, 
  GraduationCap, 
  Play, 
  Sparkles,
  MapPin,
  Calendar
} from 'lucide-react';

ChartJS.register(
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  BarElement
);

interface AdminStatsStepProps {
  responses: SurveyResponse[];
  dilemmas: Dilemma[];
  onStartQuiz: () => void;
}

export const AdminStatsStep: React.FC<AdminStatsStepProps> = ({
  responses,
  dilemmas,
  onStartQuiz
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDilemmaFilter, setSelectedDilemmaFilter] = useState<number | 'ALL'>('ALL');
  const [selectedOptionFilter, setSelectedOptionFilter] = useState<'ALL' | 'A' | 'B'>('ALL');
  const [selectedSchoolFilter, setSelectedSchoolFilter] = useState<string>('ALL');

  const totalCount = responses.length;

  // 1. School Level Counts
  const schoolCounts: Record<string, number> = {
    '초등': 0, '중등': 0, '고등': 0, '대학 및 일반': 0
  };
  // 2. Age Group Counts
  const ageCounts: Record<string, number> = {
    '10대 미만': 0, '10대 초반': 0, '10대 후반': 0, '20대': 0, '30대': 0, '40대': 0, '50대 이상': 0
  };
  // 3. MBTI Character Counts
  const mbtiCounts: Record<string, number> = {};

  responses.forEach((res) => {
    if (res.demographics?.schoolLevel) {
      schoolCounts[res.demographics.schoolLevel] = (schoolCounts[res.demographics.schoolLevel] || 0) + 1;
    }
    if (res.demographics?.ageGroup) {
      ageCounts[res.demographics.ageGroup] = (ageCounts[res.demographics.ageGroup] || 0) + 1;
    }
    if (res.mbtiType) {
      mbtiCounts[res.mbtiType] = (mbtiCounts[res.mbtiType] || 0) + 1;
    }
  });

  // Chart Data: School Level Pie Chart
  const schoolPieData = {
    labels: Object.keys(schoolCounts),
    datasets: [
      {
        data: Object.values(schoolCounts),
        backgroundColor: ['#2DD4BF', '#38BDF8', '#F59E0B', '#FF7E67'],
        borderWidth: 3,
        borderColor: '#ffffff'
      }
    ]
  };

  // Chart Data: Age Group Bar Chart
  const ageBarData = {
    labels: Object.keys(ageCounts),
    datasets: [
      {
        label: '참가자 수 (명)',
        data: Object.values(ageCounts),
        backgroundColor: '#0EA5E9',
        borderRadius: 8
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { font: { family: 'Jua', size: 12 } } }
    }
  };

  // Collect Subjective Reasons Feed
  const subjectiveFeeds: {
    responseId: string;
    dilemmaId: number;
    dilemmaTitle: string;
    category: string;
    selectedOption: 'A' | 'B';
    optionTitle: string;
    subjectiveReason: string;
    schoolLevel: SchoolLevel;
    ageGroup: AgeGroup;
    region: string;
    createdAt?: string;
  }[] = [];

  responses.forEach((res) => {
    res.answers.forEach((ans) => {
      if (ans.subjectiveReason && ans.subjectiveReason.trim() !== '') {
        const d = dilemmas.find((item) => item.id === ans.dilemmaId);
        const optTitle = ans.selectedOption === 'A' ? d?.optionA.title : d?.optionB.title;
        subjectiveFeeds.push({
          responseId: res.id || 'res-' + Math.random(),
          dilemmaId: ans.dilemmaId,
          dilemmaTitle: d?.title || `문항 #${ans.dilemmaId}`,
          category: d?.category || '',
          selectedOption: ans.selectedOption,
          optionTitle: optTitle || '',
          subjectiveReason: ans.subjectiveReason,
          schoolLevel: res.demographics.schoolLevel,
          ageGroup: res.demographics.ageGroup,
          region: res.demographics.region,
          createdAt: res.created_at
        });
      }
    });
  });

  // Filter Subjective Feed
  const filteredFeeds = subjectiveFeeds.filter((item) => {
    const matchDilemma = selectedDilemmaFilter === 'ALL' || item.dilemmaId === selectedDilemmaFilter;
    const matchOption = selectedOptionFilter === 'ALL' || item.selectedOption === selectedOptionFilter;
    const matchSchool = selectedSchoolFilter === 'ALL' || item.schoolLevel === selectedSchoolFilter;
    const matchSearch = searchQuery.trim() === '' || 
      item.subjectiveReason.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.dilemmaTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDilemma && matchOption && matchSchool && matchSearch;
  });

  // Export CSV Data
  const handleExportCSV = () => {
    if (responses.length === 0) {
      alert('다운로드할 응답 데이터가 없습니다.');
      return;
    }

    const headers = [
      '응답ID', '일시', '학교급', '연령대', '성별', '거주지역', 'MBTI유형', 'MBTI캐릭터명',
      '공리(U)', '의무(D)', '정의(J)', '배려(C)', '자율(A)', '안전(S)', '투명(T)', '실용(P)'
    ];

    const rows = responses.map((r) => [
      r.id || '',
      r.created_at || new Date().toISOString(),
      r.demographics.schoolLevel,
      r.demographics.ageGroup,
      r.demographics.gender,
      r.demographics.region,
      r.mbtiType,
      `"${r.mbtiCharacterName}"`,
      r.dimensionScores.U,
      r.dimensionScores.D,
      r.dimensionScores.J,
      r.dimensionScores.C,
      r.dimensionScores.A,
      r.dimensionScores.S,
      r.dimensionScores.T,
      r.dimensionScores.P
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ai_ethics_mbti_responses_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn pb-16">
      
      {/* Admin Stats Header Banner */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#76D7EA] shadow-[8px_8px_0_rgba(0,96,100,0.1)] text-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#E0F2F1] text-[#00695C] font-bold text-xs rounded-full border border-[#B2DFDB] shadow-2xs mb-2 font-jua">
            <BarChart3 className="w-4 h-4 text-[#00897B]" />
            <span>실시간 데이터 분석 & 통계 대시보드</span>
          </div>
          <h1 className="font-black text-3xl sm:text-4xl text-[#006064] font-jua">
            📊 AI 윤리 해변 시뮬레이터 전체 통계
          </h1>
          <p className="text-xs sm:text-sm font-sans text-slate-600 mt-1">
            학생 및 시민 참여자들의 응답 분포, 학교급별 윤리 성향, 주관식 피드백을 한눈에 파악하세요.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={onStartQuiz}
            className="btn-pop-coral px-6 py-3 rounded-full font-black text-xs sm:text-sm flex items-center gap-2 shadow-[0_4px_0_#D32F2F] font-jua"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>퀴즈 직접 체험하기</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="btn-pop-emerald px-5 py-3 rounded-full font-black text-xs sm:text-sm flex items-center gap-2 shadow-[0_4px_0_#00695C] font-jua"
          >
            <Download className="w-4 h-4" />
            <span>CSV 데이터 다운로드</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="bg-white rounded-[24px] p-5 border-4 border-[#76D7EA] shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#B2EBF2] text-[#006064] font-black flex items-center justify-center text-xl shrink-0 font-jua">
            👥
          </div>
          <div>
            <span className="text-xs font-bold text-[#006064] block font-jua">총 누적 참여자</span>
            <span className="font-black text-2xl sm:text-3xl text-[#004D40] font-jua">{totalCount}명</span>
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-5 border-4 border-[#4DD0E1] shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 font-black flex items-center justify-center text-xl shrink-0 font-jua">
            💬
          </div>
          <div>
            <span className="text-xs font-bold text-sky-900 block font-jua">작성된 주관식 피드백</span>
            <span className="font-black text-2xl sm:text-3xl text-sky-950 font-jua">{subjectiveFeeds.length}개</span>
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-5 border-4 border-[#FFD54F] shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF9C4] text-[#5D4037] font-black flex items-center justify-center text-xl shrink-0 font-jua">
            🏫
          </div>
          <div>
            <span className="text-xs font-bold text-[#5D4037] block font-jua">최다 참여 그룹</span>
            <span className="font-black text-lg text-[#5D4037] font-jua">
              {Object.entries(schoolCounts).sort((a,b) => b[1] - a[1])[0]?.[0] || '초등'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-5 border-4 border-[#FF8A80] shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-800 font-black flex items-center justify-center text-xl shrink-0 font-jua">
            🏖️
          </div>
          <div>
            <span className="text-xs font-bold text-rose-900 block font-jua">인기 MBTI 캐릭터</span>
            <span className="font-black text-lg text-rose-950 font-jua">
              {Object.entries(mbtiCounts).sort((a,b) => b[1] - a[1])[0]?.[0] || 'UJAT'}
            </span>
          </div>
        </div>

      </div>

      {/* Distribution Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* School Level Pie Chart */}
        <div className="bg-white rounded-[32px] p-6 border-4 border-[#76D7EA] shadow-[8px_8px_0_rgba(0,96,100,0.1)] space-y-4">
          <div className="border-b-2 border-[#B2EBF2] pb-3 flex items-center justify-between">
            <h3 className="font-black text-xl text-[#006064] flex items-center gap-2 font-jua">
              <PieChartIcon className="w-5 h-5 text-[#00897B]" />
              학교급 / 구별 참여 비율
            </h3>
          </div>
          <div className="h-64 relative">
            <Pie data={schoolPieData} options={chartOptions} />
          </div>
        </div>

        {/* Age Group Bar Chart */}
        <div className="bg-white rounded-[32px] p-6 border-4 border-[#4DD0E1] shadow-[8px_8px_0_rgba(0,96,100,0.1)] space-y-4">
          <div className="border-b-2 border-[#B2EBF2] pb-3 flex items-center justify-between">
            <h3 className="font-black text-xl text-[#006064] flex items-center gap-2 font-jua">
              <BarChart3 className="w-5 h-5 text-[#00897B]" />
              연령대별 참가자 분포
            </h3>
          </div>
          <div className="h-64 relative">
            <Bar data={ageBarData} options={chartOptions} />
          </div>
        </div>

      </div>

      {/* Subjective Responses Feed Section (주관식 답변 피드) */}
      <div className="bg-[#E0F7FA] rounded-[32px] p-6 sm:p-8 border-4 border-[#76D7EA] shadow-[8px_8px_0_rgba(0,96,100,0.1)] space-y-6">
        
        <div className="border-b-2 border-[#76D7EA] pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-black text-2xl text-[#006064] flex items-center gap-2 font-jua">
              <MessageSquare className="w-6 h-6 text-[#00897B]" />
              💬 딜레마 속 나의 생각 (주관식 피드)
            </h2>
            <p className="text-xs text-slate-600 font-sans mt-0.5">
              딜레마 질문별, 선택지(A/B)별 작성된 실재 생생한 주관식 선택 이유입니다.
            </p>
          </div>

          <span className="bg-[#FFF9C4] text-[#5D4037] font-black text-xs px-3.5 py-1 rounded-full border border-[#FBC02D] shadow-2xs self-start md:self-auto font-jua">
            총 {filteredFeeds.length}개 피드 검색됨
          </span>
        </div>

        {/* Filters Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border-2 border-[#76D7EA]">
          
          {/* Search Query */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="피드 내용 검색..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-sans focus:outline-none focus:border-[#00897B] shadow-2xs"
            />
          </div>

          {/* Dilemma Question Filter */}
          <div>
            <select
              value={selectedDilemmaFilter}
              onChange={(e) => setSelectedDilemmaFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold font-jua focus:outline-none focus:border-[#00897B] shadow-2xs"
            >
              <option value="ALL">전체 문항 보기</option>
              {dilemmas.map((d) => (
                <option key={d.id} value={d.id}>
                  Q{d.id}. {d.title}
                </option>
              ))}
            </select>
          </div>

          {/* Choice Option Filter */}
          <div>
            <select
              value={selectedOptionFilter}
              onChange={(e) => setSelectedOptionFilter(e.target.value as 'ALL' | 'A' | 'B')}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold font-jua focus:outline-none focus:border-[#00897B] shadow-2xs"
            >
              <option value="ALL">전체 선택지 (A/B)</option>
              <option value="A">선택지 A 선택 피드만</option>
              <option value="B">선택지 B 선택 피드만</option>
            </select>
          </div>

          {/* School Filter */}
          <div>
            <select
              value={selectedSchoolFilter}
              onChange={(e) => setSelectedSchoolFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold font-jua focus:outline-none focus:border-[#00897B] shadow-2xs"
            >
              <option value="ALL">전체 학교급/구분</option>
              <option value="초등">초등학생</option>
              <option value="중등">중학생</option>
              <option value="고등">고등학생</option>
              <option value="대학 및 일반">대학 및 일반</option>
            </select>
          </div>

        </div>

        {/* Feed List Cards */}
        {filteredFeeds.length === 0 ? (
          <div className="text-center py-12 bg-white/80 rounded-2xl border-2 border-[#76D7EA] space-y-2">
            <span className="text-4xl">🏖️</span>
            <p className="font-bold font-jua text-[#006064] text-sm">해당 조건에 부합하는 주관식 피드가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFeeds.map((item, idx) => (
              <div key={idx} className="bg-white/90 p-4 rounded-2xl border-2 border-[#B2EBF2] space-y-2.5 shadow-2xs hover:border-[#4DD0E1] transition-colors">
                
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-jua">
                  <span className="bg-[#B2EBF2] text-[#006064] px-2.5 py-0.5 rounded-full border border-[#4DD0E1] font-bold">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200 text-[11px]">
                      {item.schoolLevel} · {item.ageGroup} · {item.region}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                      item.selectedOption === 'A' ? 'bg-[#00897B] text-white' : 'bg-[#FF7043] text-white'
                    }`}>
                      선택 [{item.selectedOption}]
                    </span>
                  </div>
                </div>

                <h4 className="font-black text-sm text-[#004D40] font-jua">
                  {item.dilemmaTitle}
                </h4>

                <p className="text-xs font-sans text-slate-800 bg-[#E0F7FA]/40 p-3 rounded-xl border border-[#B2EBF2] leading-relaxed italic">
                  "{item.subjectiveReason}"
                </p>

              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};
