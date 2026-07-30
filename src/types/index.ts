export type SchoolLevel = '초등' | '중등' | '고등' | '대학 및 일반';

export type AgeGroup = '10대 미만' | '10대 초반' | '10대 후반' | '20대' | '30대' | '40대' | '50대 이상';

export type Gender = '남성' | '여성';

export const REGIONS = [
  '서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종',
  '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'
] as const;

export type Region = typeof REGIONS[number];

export interface Demographics {
  schoolLevel: SchoolLevel;
  ageGroup: AgeGroup;
  gender: Gender;
  region: Region;
}

export type EthicsDimension = 'UD' | 'JC' | 'AS' | 'TP';
// U (Utilitarianism/공리) vs D (Deontology/의무)
// J (Justice/정의) vs C (Care/배려)
// A (Autonomy/자율) vs S (Safety/안전)
// T (Transparency/투명) vs P (Privacy/실용)

export interface DilemmaOption {
  key: 'A' | 'B';
  title: string;
  description: string;
  dimensionValue: 'U' | 'D' | 'J' | 'C' | 'A' | 'S' | 'T' | 'P';
  theoryTag: string; // e.g., '공리주의 (Utilitarianism)', '의무론 (Deontology)', '존 롤스의 정의론'
}

export interface Dilemma {
  id: number;
  category: string; // e.g., '자율주행 & 인명구조', '의료 AI & 수술 순위', '창작 AI & 저작권'
  title: string;
  situation: string;
  beachAnalogy: string; // Cute beach themed metaphor for elementary/youth understanding
  imageUrl?: string;
  optionA: DilemmaOption;
  optionB: DilemmaOption;
  explanation: string; // Detailed educational ethical context
}

export interface UserAnswer {
  dilemmaId: number;
  selectedOption: 'A' | 'B';
  dimensionValue: 'U' | 'D' | 'J' | 'C' | 'A' | 'S' | 'T' | 'P';
  subjectiveReason?: string;
}

export type MBTIResultType = 'UJAT' | 'UJSP' | 'UCAT' | 'UCSP' | 'DJAT' | 'DJSP' | 'DCAT' | 'DCSP';

export interface MBTICharacter {
  type: MBTIResultType;
  title: string;
  subtitle: string;
  characterName: string;
  emoji: string;
  bgGradient: string;
  textColor: string;
  badgeBg: string;
  catchphrase: string;
  description: string;
  strengths: string[];
  ethicsTips: string[];
  recommendedRoles: string[];
  beachBuddy: string; // Matching beach character
}

export interface SurveyResponse {
  id?: string;
  created_at?: string;
  demographics: Demographics;
  answers: UserAnswer[];
  mbtiType: MBTIResultType;
  mbtiCharacterName: string;
  dimensionScores: {
    U: number;
    D: number;
    J: number;
    C: number;
    A: number;
    S: number;
    T: number;
    P: number;
  };
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  isConnected: boolean;
}
