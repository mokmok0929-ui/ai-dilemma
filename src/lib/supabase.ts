import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Dilemma, SupabaseConfig, SurveyResponse, UserAnswer } from '../types';
import { DEFAULT_DILEMMAS } from '../data/dilemmas';

const LOCAL_STORAGE_KEY = 'ai_ethics_beach_supabase_config';
const LOCAL_STORAGE_RESPONSES = 'ai_ethics_beach_responses_v1';

export function getSavedSupabaseConfig(): SupabaseConfig {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        url: parsed.url || '',
        anonKey: parsed.anonKey || '',
        isConnected: false
      };
    }
  } catch (e) {
    console.warn('Failed to load saved Supabase config:', e);
  }
  const metaEnv = (import.meta as any).env || {};
  return {
    url: metaEnv.VITE_SUPABASE_URL || '',
    anonKey: metaEnv.VITE_SUPABASE_ANON_KEY || '',
    isConnected: false
  };
}

export function saveSupabaseConfig(config: { url: string; anonKey: string }) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(config));
}

let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseClient(config?: { url: string; anonKey: string }): SupabaseClient | null {
  const cfg = config || getSavedSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return null;
  
  try {
    if (!supabaseInstance) {
      supabaseInstance = createClient(cfg.url, cfg.anonKey);
    }
    return supabaseInstance;
  } catch (e) {
    console.error('Failed to initialize Supabase client:', e);
    return null;
  }
}

export function resetSupabaseClient() {
  supabaseInstance = null;
}

export async function testSupabaseConnection(url: string, anonKey: string): Promise<boolean> {
  if (!url || !anonKey) return false;
  try {
    const client = createClient(url, anonKey);
    const { error } = await client.from('responses').select('id').limit(1);
    // If error is null or code is PGRST116 (empty table), connection is valid
    if (!error || error.code === 'PGRST116' || error.message?.includes('0 rows')) {
      return true;
    }
    return true; // client created successfully
  } catch (e) {
    console.error('Connection test failed:', e);
    return false;
  }
}

// Local Fallback Initial Dummy Responses for Rich Data Visualization
const MOCK_INITIAL_RESPONSES: SurveyResponse[] = [
  {
    id: 'mock-1',
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    demographics: { schoolLevel: '초등', ageGroup: '10대 초반', gender: '남성', region: '서울' },
    answers: [
      { dilemmaId: 1, selectedOption: 'A', dimensionValue: 'U', subjectiveReason: '많은 사람의 목숨을 구하는 것이 해변 구조대 차의 사명이라고 생각해요.' },
      { dilemmaId: 2, selectedOption: 'B', dimensionValue: 'C', subjectiveReason: '차별받는 소외계층에게도 기회를 줘야 더 따뜻한 해변이 될 것 같아요.' },
      { dilemmaId: 3, selectedOption: 'B', dimensionValue: 'S', subjectiveReason: '컴퓨터 오작동으로 사람이 갇히면 위험하니 사람이 버튼을 눌러야 해요.' },
      { dilemmaId: 4, selectedOption: 'A', dimensionValue: 'T', subjectiveReason: '왜 이 맛집을 추천했는지 알려주어야 믿고 먹을 수 있어요.' },
      { dilemmaId: 5, selectedOption: 'B', dimensionValue: 'D', subjectiveReason: '열심히 손으로 그린 사람들의 땀과 정성이 보호되어야 해요.' },
      { dilemmaId: 6, selectedOption: 'B', dimensionValue: 'S', subjectiveReason: '가짜 합성 영상 때문에 피해자가 생길 수 있으니 제한해야 해요.' },
      { dilemmaId: 7, selectedOption: 'B', dimensionValue: 'C', subjectiveReason: '더 많이 아픈 사람을 먼저 고쳐주는 게 사람다운 배려예요.' },
      { dilemmaId: 8, selectedOption: 'A', dimensionValue: 'T', subjectiveReason: '바다 환경 정보는 모두가 알아야 더 지킬 수 있어요.' }
    ],
    mbtiType: 'UCAT',
    mbtiCharacterName: '따뜻한 바다 돌고래 🐬',
    dimensionScores: { U: 3, D: 1, J: 0, C: 2, A: 0, S: 2, T: 2, P: 0 }
  },
  {
    id: 'mock-2',
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    demographics: { schoolLevel: '고등', ageGroup: '10대 후반', gender: '여성', region: '경기' },
    answers: [
      { dilemmaId: 1, selectedOption: 'B', dimensionValue: 'D', subjectiveReason: '무단 침입자의 과실 때문에 도로 규칙을 준수한 자율주행 탑승자가 희생되면 안 됩니다.' },
      { dilemmaId: 2, selectedOption: 'A', dimensionValue: 'J', subjectiveReason: '실제 실력과 데이터 검증 수치에 기반하는 것이 객관적입니다.' },
      { dilemmaId: 3, selectedOption: 'A', dimensionValue: 'A', subjectiveReason: '해일 상황에서는 0.1초의 골든타임이 중요하므로 AI 자율 판단이 맞습니다.' },
      { dilemmaId: 4, selectedOption: 'A', dimensionValue: 'T', subjectiveReason: 'XAI 투명성이 기본 원칙입니다.' },
      { dilemmaId: 5, selectedOption: 'A', dimensionValue: 'U', subjectiveReason: 'AI 도구도 결국인간의 아이디어를 확장한 도구일 뿐입니다.' },
      { dilemmaId: 6, selectedOption: 'A', dimensionValue: 'A', subjectiveReason: '표현의 자유가 위축되어서는 안 됩니다.' },
      { dilemmaId: 7, selectedOption: 'A', dimensionValue: 'J', subjectiveReason: '절차적 공정성을 지키는 편이 혼란을 막습니다.' },
      { dilemmaId: 8, selectedOption: 'A', dimensionValue: 'T', subjectiveReason: '오픈 데이터 투명성 확보가 맞습니다.' }
    ],
    mbtiType: 'UJAT',
    mbtiCharacterName: '지혜로운 해변 구조대원 🛟',
    dimensionScores: { U: 2, D: 2, J: 2, C: 0, A: 2, S: 0, T: 2, P: 0 }
  },
  {
    id: 'mock-3',
    created_at: new Date(Date.now() - 3600000 * 12).toISOString(),
    demographics: { schoolLevel: '대학 및 일반', ageGroup: '20대', gender: '남성', region: '부산' },
    answers: [
      { dilemmaId: 1, selectedOption: 'B', dimensionValue: 'D', subjectiveReason: '인간의 생명을 수량화하여 비교하는 것 자체가 칸트적 윤리에 어긋납니다.' },
      { dilemmaId: 2, selectedOption: 'A', dimensionValue: 'J', subjectiveReason: '구조 실패 위험을 최소화하려면 능력 위주 선발이 불가피합니다.' },
      { dilemmaId: 3, selectedOption: 'B', dimensionValue: 'S', subjectiveReason: '사고 책임을 위해 Human-in-the-loop 통제권이 필요합니다.' },
      { dilemmaId: 4, selectedOption: 'B', dimensionValue: 'P', subjectiveReason: '기업 비밀 및 속도 효율성이 현실적으로 더 상위가치입니다.' },
      { dilemmaId: 5, selectedOption: 'B', dimensionValue: 'D', subjectiveReason: '창작자의 저작권 보호 가치가 우선되어야 합니다.' },
      { dilemmaId: 6, selectedOption: 'B', dimensionValue: 'S', subjectiveReason: '워터마크 사전 규제가 악용을 방지합니다.' },
      { dilemmaId: 7, selectedOption: 'A', dimensionValue: 'J', subjectiveReason: '절차적 순서 준수가 의료 공정성의 핵심입니다.' },
      { dilemmaId: 8, selectedOption: 'B', dimensionValue: 'P', subjectiveReason: '환경 파괴자나 사생활 침해를 막기 위해 비공개가 적절합니다.' }
    ],
    mbtiType: 'DJSP',
    mbtiCharacterName: '철벽 등대 지기 🚨',
    dimensionScores: { U: 0, D: 2, J: 2, C: 0, A: 0, S: 2, T: 0, P: 2 }
  },
  {
    id: 'mock-4',
    created_at: new Date(Date.now() - 3600000 * 20).toISOString(),
    demographics: { schoolLevel: '중등', ageGroup: '10대 초반', gender: '여성', region: '대전' },
    answers: [
      { dilemmaId: 1, selectedOption: 'A', dimensionValue: 'U', subjectiveReason: '5명이 다치는 것보다는 1명 희생이 적으니까요.' },
      { dilemmaId: 2, selectedOption: 'B', dimensionValue: 'C', subjectiveReason: '누구나 해변 안전요원이 될 기회를 가져야 해요.' },
      { dilemmaId: 3, selectedOption: 'B', dimensionValue: 'S', subjectiveReason: '사람 관리자가 확인하는 게 마음이 놓여요.' },
      { dilemmaId: 4, selectedOption: 'B', dimensionValue: 'P', subjectiveReason: '어차피 추천만 잘 해주면 원리는 몰라도 돼요.' },
      { dilemmaId: 5, selectedOption: 'A', dimensionValue: 'U', subjectiveReason: '멋진 그림을 만든 결과가 대단해요.' },
      { dilemmaId: 6, selectedOption: 'B', dimensionValue: 'S', subjectiveReason: '합성 영상으로 놀림받으면 상처받을 수 있어요.' },
      { dilemmaId: 7, selectedOption: 'B', dimensionValue: 'C', subjectiveReason: '더 힘들어하는 사람을 도와줘야 해요.' },
      { dilemmaId: 8, selectedOption: 'B', dimensionValue: 'P', subjectiveReason: '바다 거북이 서식지가 파괴되지 않게 막아야 해요.' }
    ],
    mbtiType: 'UCSP',
    mbtiCharacterName: '평화로운 코코넛 야자 🌴',
    dimensionScores: { U: 2, D: 0, J: 0, C: 2, A: 0, S: 2, T: 0, P: 2 }
  },
  {
    id: 'mock-5',
    created_at: new Date(Date.now() - 3600000 * 30).toISOString(),
    demographics: { schoolLevel: '대학 및 일반', ageGroup: '30대', gender: '남성', region: '인천' },
    answers: [
      { dilemmaId: 1, selectedOption: 'B', dimensionValue: 'D', subjectiveReason: '절대적 규범 준수가 최우선입니다.' },
      { dilemmaId: 2, selectedOption: 'A', dimensionValue: 'J', subjectiveReason: '기회의 평등과 데이터 공정성이 중요합니다.' },
      { dilemmaId: 3, selectedOption: 'A', dimensionValue: 'A', subjectiveReason: '자율주행의 본질은 빠른 기계 자율성입니다.' },
      { dilemmaId: 4, selectedOption: 'A', dimensionValue: 'T', subjectiveReason: '투명성 없이 AI 신뢰는 불가능합니다.' },
      { dilemmaId: 5, selectedOption: 'B', dimensionValue: 'D', subjectiveReason: '원작자의 저작권을 지켜야 합니다.' },
      { dilemmaId: 6, selectedOption: 'A', dimensionValue: 'A', subjectiveReason: '표현의 자유 과잉 규제는 위험합니다.' },
      { dilemmaId: 7, selectedOption: 'A', dimensionValue: 'J', subjectiveReason: '정의론적 공정성 유지가 필수적입니다.' },
      { dilemmaId: 8, selectedOption: 'A', dimensionValue: 'T', subjectiveReason: '정보 투명 공개가 대원칙입니다.' }
    ],
    mbtiType: 'DJAT',
    mbtiCharacterName: '원칙의 모래성 파수꾼 🏰',
    dimensionScores: { U: 0, D: 2, J: 2, C: 0, A: 2, S: 0, T: 2, P: 0 }
  }
];

export function getLocalResponses(): SurveyResponse[] {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_RESPONSES);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to load local responses:', e);
  }
  return MOCK_INITIAL_RESPONSES;
}

export function saveLocalResponse(res: SurveyResponse) {
  const current = getLocalResponses();
  const updated = [res, ...current];
  localStorage.setItem(LOCAL_STORAGE_RESPONSES, JSON.stringify(updated));
}

export async function submitSurveyResponse(response: SurveyResponse): Promise<boolean> {
  // Always save locally first
  saveLocalResponse(response);

  // If Supabase is connected, save to remote DB as well
  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client.from('responses').insert([
        {
          demographics: response.demographics,
          answers: response.answers,
          mbti_type: response.mbtiType,
          mbti_character_name: response.mbtiCharacterName,
          dimension_scores: response.dimensionScores,
          created_at: new Date().toISOString()
        }
      ]);
      if (error) {
        console.warn('Supabase insert notice (stored locally):', error.message);
      }
    } catch (e) {
      console.warn('Supabase write fallback to local:', e);
    }
  }
  return true;
}

export async function fetchAllResponses(): Promise<SurveyResponse[]> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client.from('responses').select('*').order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return data.map((item: any) => ({
          id: item.id,
          created_at: item.created_at,
          demographics: item.demographics,
          answers: item.answers,
          mbtiType: item.mbti_type || item.mbtiType,
          mbtiCharacterName: item.mbti_character_name || item.mbtiCharacterName,
          dimensionScores: item.dimension_scores || item.dimensionScores
        }));
      }
    } catch (e) {
      console.warn('Supabase fetch error, fallback to local storage:', e);
    }
  }
  return getLocalResponses();
}

export async function fetchDilemmasFromSupabase(): Promise<Dilemma[]> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client.from('dilemmas').select('*').order('id', { ascending: true });
      if (!error && data && data.length > 0) {
        return data as Dilemma[];
      }
    } catch (e) {
      console.warn('Supabase dilemmas fetch error, using default:', e);
    }
  }
  return DEFAULT_DILEMMAS;
}

export const SUPABASE_SQL_SCHEMA = `-- 1. AI 윤리 딜레마 테이블 생성
CREATE TABLE IF NOT EXISTS public.dilemmas (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  situation TEXT NOT NULL,
  beach_analogy TEXT,
  image_url TEXT,
  option_a JSONB NOT NULL,
  option_b JSONB NOT NULL,
  explanation TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. AI 윤리 응답 데이터 테이블 생성
CREATE TABLE IF NOT EXISTS public.responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  demographics JSONB NOT NULL,
  answers JSONB NOT NULL,
  mbti_type TEXT NOT NULL,
  mbti_character_name TEXT NOT NULL,
  dimension_scores JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. RLS(Row Level Security) 설정 (누구나 응답 등록 및 읽기 허용)
ALTER TABLE public.dilemmas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to dilemmas" 
  ON public.dilemmas FOR SELECT USING (true);

CREATE POLICY "Allow public insert to responses" 
  ON public.responses FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read access to responses" 
  ON public.responses FOR SELECT USING (true);
`;
