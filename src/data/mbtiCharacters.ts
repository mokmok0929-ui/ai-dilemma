import { MBTICharacter, MBTIResultType } from '../types';

export const MBTI_CHARACTERS: Record<MBTIResultType, MBTICharacter> = {
  UJAT: {
    type: 'UJAT',
    title: '효율과 정의의 바다 리더',
    subtitle: '공리주의 × 정의론 × 자율성 × 투명성',
    characterName: '지혜로운 해변 구조대원 🛟',
    emoji: '🛟',
    bgGradient: 'from-teal-400 via-emerald-400 to-cyan-500',
    textColor: 'text-teal-900',
    badgeBg: 'bg-teal-100 text-teal-800 border-teal-300',
    catchphrase: '“더 많은 사람들의 안전을 위해, 명확한 규칙과 자유로운 기술 판단으로 이끌어갑니다!”',
    description: '당신은 전체 사회의 행복과 효율성을 높이면서도 공정한 정의와 투명성을 중시하는 추진력 넘치는 윤리 리더입니다. AI 기술이 인간의 자율성을 보장하며 명확히 공개되어야 함을 확신합니다.',
    strengths: [
      '최대 다수의 이익을 도출하는 뛰어난 문제 해결력',
      '명확한 가이드라인과 데이터 투명성 확보 능력',
      'AI 자율 기술의 유용성을 빠르게 채택하는 결단력'
    ],
    ethicsTips: [
      '효율 수치만 좇다 보면 소외될 수 있는 약자의 목소리에 한 번 더 귀 기울여 보세요.',
      '투명성 확보와 더불어 개인 정보 보호 조치도 꼼꼼히 챙기면 더욱 완벽합니다.'
    ],
    recommendedRoles: ['AI 윤리 정책 기획자', '스마트 시티 자율주행 안전 감독관', '알고리즘 감사관'],
    beachBuddy: '철벽 등대 지기 🚨 (서로 원칙과 실용의 균형을 잡아주는 명콤비!)'
  },
  UJSP: {
    type: 'UJSP',
    title: '거침없는 실용 윤리 마스터',
    subtitle: '공리주의 × 정의론 × 안전통제 × 프라이버시',
    characterName: '실용적인 서핑 프로 🏄‍♂️',
    emoji: '🏄‍♂️',
    bgGradient: 'from-amber-300 via-orange-400 to-coral-400',
    textColor: 'text-amber-950',
    badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
    catchphrase: '“파도를 타듯 거침없이! 현실적인 결과와 철저한 안전 통제가 정답입니다.”',
    description: '당신은 상상 속에 머무는 윤리 논쟁보다 실제 작동하는 안전한 AI 시스템과 결과 중심의 실용성을 추구하는 해결사입니다. 기술 오남용을 막는 신중한 안전 통제를 중시합니다.',
    strengths: [
      '현실적이고 빠른 의사결정과 위험 관리 능력',
      '기계적 공정함과 안전 기준을 준수하는 책임감',
      '실용적이고 실재하는 문제 해결에 탁월'
    ],
    ethicsTips: [
      '안전과 보안에 매몰되어 새로운 기술 혁신의 자율적 기회를 억누르지 않도록 유연함을 가지세요.',
      '숫자로 측정되지 않는 인간 감정과 배려의 가치도 존중해보세요.'
    ],
    recommendedRoles: ['AI 시스템 보안 전문가', '산업용 로봇 안전 평가사', '데이터 프라이버시 장교'],
    beachBuddy: '따뜻한 바다 돌고래 🐬 (냉철함 속에 다정한 감성을 채워주는 친구!)'
  },
  UCAT: {
    type: 'UCAT',
    title: '공감과 혁신의 바다 가이드',
    subtitle: '공리주의 × 배려윤리 × 자율성 × 투명성',
    characterName: '따뜻한 바다 돌고래 🐬',
    emoji: '🐬',
    bgGradient: 'from-sky-300 via-blue-400 to-indigo-400',
    textColor: 'text-blue-950',
    badgeBg: 'bg-sky-100 text-sky-900 border-sky-300',
    catchphrase: '“기술은 사람을 위해 존재해요. 모두가 웃을 수 있는 다정한 AI를 만들어요!”',
    description: '당신은 공감 능력이 뛰어나며, AI 기술이 만드는 혜택이 모든 이들에게 따뜻하게 전달되기를 꿈꾸는 다정한 혁신가입니다. 기술의 자율성과 오픈 투명성을 응원합니다.',
    strengths: [
      '인간 중심의 따뜻한 공감과 다양성을 품는 마음',
      'AI의 긍정적 가능성을 확장하는 높은 혁신성',
      '소통과 투명한 데이터 공유를 촉진하는 포용력'
    ],
    ethicsTips: [
      '따뜻한 의도만으로 시작했더라도 오작동 시 대비할 수 있는 확실한 안전 제어장치를 구비하세요.',
      '전체 공익을 생각하면서도 한 사람의 기본적 권리 선을 침해하지 않도록 주의하세요.'
    ],
    recommendedRoles: ['생성형 AI 헬스케어 디자이너', 'AI 포용성 및 접근성 연구원', '소셜 벤처 테크 리더'],
    beachBuddy: '원칙의 모래성 파수꾼 🏰 (따뜻함에 흔들리지 않는 든든한 등대!)'
  },
  UCSP: {
    type: 'UCSP',
    title: '평화롭고 신중한 힐링 보호자',
    subtitle: '공리주의 × 배려윤리 × 안전통제 × 프라이버시',
    characterName: '평화로운 코코넛 야자 🌴',
    emoji: '🌴',
    bgGradient: 'from-emerald-300 via-teal-400 to-cyan-500',
    textColor: 'text-emerald-950',
    badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    catchphrase: '“지친 이들에게 휴식을! 따뜻한 케어와 프라이버시 보호가 먼저입니다.”',
    description: '당신은 자상하고 신중한 마음으로 사람들을 케어하며, 개인 정보 오남용이나 부작용이 없는 유용한 AI 환경을 만듭니다. 과도한 노출보다 조용하고 안전한 지지대를 선호합니다.',
    strengths: [
      '취약 계층과 사용자의 감정적 안전을 우선시하는 태도',
      '개인정보 오남용 방지 및 섬세한 위험 감지력',
      '조화롭고 안정적인 윤리 환경 조성'
    ],
    ethicsTips: [
      '지나치게 보수적인 기준 때문에 필요한 데이터 공유와 발전 속도가 지연되지 않도록 범위를 조율해보세요.'
    ],
    recommendedRoles: ['AI 심리상담 솔루션 개발자', '어린이/청소년 AI 윤리 교육가', '데이터 보호 전문관'],
    beachBuddy: '지혜로운 해변 구조대원 🛟 (시원시원한 해결 능력으로 시너지를 만들어냄!)'
  },
  DJAT: {
    type: 'DJAT',
    title: '절대 원칙의 모래성 파수꾼',
    subtitle: '의무론 × 정의론 × 자율성 × 투명성',
    characterName: '원칙의 모래성 파수꾼 🏰',
    emoji: '🏰',
    bgGradient: 'from-coral-300 via-rose-400 to-pink-500',
    textColor: 'text-rose-950',
    badgeBg: 'bg-rose-100 text-rose-900 border-rose-300',
    catchphrase: '“원칙 없이는 단 한 줄의 알고리즘도 모래성처럼 무너집니다!”',
    description: '당신은 인간의 존엄성, 절대적 윤리 규범, 정의를 단 한 순간도 타협하지 않는 곧은 수호자입니다. 아무리 다수가 좋아하더라도 기본권을 침해하는 AI에는 단호히 반대합니다.',
    strengths: [
      '타협하지 않는 철저한 윤리적 소신과 도덕성',
      '알고리즘 편향성과 인권 침해를 차단하는 혜안',
      '설명 가능한 AI(XAI)와 투명한 가이드라인 준수'
    ],
    ethicsTips: [
      '원칙이 너무 가혹하면 극단적 딜레마 상황에서 아무것도 결정하지 못하는 병목이 생길 수 있습니다.',
      '상황에 따른 실용적 타협점과 긴급 판단의 여지를 인정하는 지혜가 필요합니다.'
    ],
    recommendedRoles: ['국제 AI 인권 옴부즈맨', 'AI 윤리 법률 변호사', '알고리즘 공정성 검증관'],
    beachBuddy: '실용적인 서핑 프로 🏄‍♂️ (막힌 상황을 시원하게 뚫어주는 현실주의 파트너!)'
  },
  DJSP: {
    type: 'DJSP',
    title: '흔들리지 않는 철벽 지키미',
    subtitle: '의무론 × 정의론 × 안전통제 × 프라이버시',
    characterName: '철벽 등대 지기 🚨',
    emoji: '🚨',
    bgGradient: 'from-amber-400 via-yellow-500 to-orange-500',
    textColor: 'text-amber-950',
    badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
    catchphrase: '“어두운 바다에서도 정직한 등대 빛처럼! 철저한 윤리 규정과 안전을 사수합니다.”',
    description: '당신은 거친 파도 속에서도 중심을 잡는 등대처럼 철저한 가이드라인 준수, 개인정보 보안, 인간 통제를 지키는 든든한 방어자입니다.',
    strengths: [
      '시스템 오작동과 해킹, 악용 위험을 차단하는 꼼꼼함',
      '법적·윤리적 규정과 지침의 철저한 이행',
      '예상치 못한 재난 상황에서도 흔들리지 않는 가치관'
    ],
    ethicsTips: [
      '지나친 매뉴얼주의가 혁신적인 시도를 가로막지 않도록 가끔은 자율성을 보장해 주세요.'
    ],
    recommendedRoles: ['국가 AI 안전 연구소 연구원', '금융/의료 AI 감사위원', '보안 아키텍트'],
    beachBuddy: '따뜻한 바다 돌고래 🐬 (경직된 마음을 한결 부드럽게 풀어주는 따뜻한 친구!)'
  },
  DCAT: {
    type: 'DCAT',
    title: '작은 생명도 품는 다정한 수호자',
    subtitle: '의무론 × 배려윤리 × 자율성 × 투명성',
    characterName: '다정한 소라게 수호자 🐚',
    emoji: '🐚',
    bgGradient: 'from-fuchsia-300 via-pink-400 to-rose-400',
    textColor: 'text-fuchsia-950',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300',
    catchphrase: '“작은 소라게 하나도 소중하게! 모두를 위한 투명하고 다정한 존엄성을 믿어요.”',
    description: '당신은 단 한 명의 무고한 소외자도 발생하지 않도록 섬세하게 보살피며, 인간의 자율성을 존중하고 모든 정보를 투명하게 밝히는 선량한 보호자입니다.',
    strengths: [
      '약자와 개별 사용자의 마음을 어루만지는 세심함',
      '의무감에 기반한 높은 도덕적 책임 의식',
      '공정하고 투명한 기술 소통 능력'
    ],
    ethicsTips: [
      '모든 이들의 요구를 다 반영하려다 보면 전체적인 결정 속도가 지나치게 느려질 수 있습니다.'
    ],
    recommendedRoles: ['배리어프리 AI 서비스 디자이너', 'AI 인권 보호 운동가', '교육용 AI 콘텐츠 기획자'],
    beachBuddy: '지혜로운 해변 구조대원 🛟 (세심한 보호와 추진력의 환상 조합!)'
  },
  DCSP: {
    type: 'DCSP',
    title: '깊은 바다 속 보석 같은 신중가',
    subtitle: '의무론 × 배려윤리 × 안전통제 × 프라이버시',
    characterName: '신중한 조개 껍데기 🦪',
    emoji: '🦪',
    bgGradient: 'from-violet-300 via-purple-400 to-indigo-500',
    textColor: 'text-violet-950',
    badgeBg: 'bg-violet-100 text-violet-900 border-violet-300',
    catchphrase: '“바닷속 깊은 조개처럼 조심스럽게, 안전과 진정성을 최우선으로 검증합니다.”',
    description: '당신은 돌다리도 두드려보고 건너듯 AI 도입 전 안전성, 프라이버시, 인간 생명의 소중함을 몇 번이고 검증하는 신중하고 성실한 연구자 유형입니다.',
    strengths: [
      '돌발 부작용을 사전에 선제 파악하는 정밀한 분석력',
      '사용자의 프라이버시와 기본권에 대한 확실한 수호',
      '진정성 있고 깊이 있는 윤리적 통찰력'
    ],
    ethicsTips: [
      '위험에 대한 두려움으로 변화 자체를 주저하기보다는, 안전 지지대를 차근차근 구축하며 나아가보세요.'
    ],
    recommendedRoles: ['AI 안전 검증 수석 연구원', '생명 윤리 심의위원회(IRB) 위원', 'AI 데이터 보안 컨설턴트'],
    beachBuddy: '실용적인 서핑 프로 🏄‍♂️ (막막할 때 도전 정신을 북돋아주는 메이트!)'
  }
};
