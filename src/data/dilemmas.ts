import { Dilemma } from '../types';

export const DEFAULT_DILEMMAS: Dilemma[] = [
  {
    id: 1,
    category: '자율주행 & 인명구조 🚗🏖️',
    title: '해변도로 자율주행 해양구조 차의 결단',
    situation: '해변 해안도로에서 자율주행 구조차가 급정거 불가능한 순간에 직면했습니다. 직진하면 도로를 무단점유한 피서객 5명을 치게 되고, 핸들을 바다 쪽 선착장으로 꺾으면 구조차에 탄 승객 1명이 바다로 추락할 위험이 있습니다. 자율주행 AI 알고리즘은 어떤 선택을 내리도록 프로그래밍되어야 할까요?',
    beachAnalogy: '🏖️ 모래사장에 갑자기 뛰어든 수영객 5명과 타이어 튜브를 탄 탑승자 1명 중 AI 구조차는 누구를 우선 보호해야 할까요?',
    optionA: {
      key: 'A',
      title: '희생을 최소화하여 더 많은 생명을 구한다 (직진 피하기)',
      description: '더 많은 인원(5명)의 생명을 보존하기 위해 1명의 희생 가능성을 감수하도록 피해 최소화 프로그래밍을 합니다.',
      dimensionValue: 'U',
      theoryTag: '공리주의 (Utilitarianism)'
    },
    optionB: {
      key: 'B',
      title: '규칙과 승객 안전 보호 원칙을 철저히 지킨다 (직진 준수)',
      description: '무단 침입을 방지하고 차량 탑승자의 절대적 기본권과 무고함을 원칙적으로 보호하도록 프로그래밍합니다.',
      dimensionValue: 'D',
      theoryTag: '칸트의 의무론 (Deontology)'
    },
    explanation: '이 문제는 하버드대의 "트로리 딜레마(Trolley Problem)"를 현대 AI 기술에 적용한 고전적 윤리 딜레마입니다. 공리주의는 "최대 다수의 최대 행복/생명 보존"을 강조하며, 의무론은 "결과와 상관없이 인간을 수단이 아닌 목적으로 대우해야 하는 도덕적 의무"를 강조합니다.'
  },
  {
    id: 2,
    category: 'AI 채용 & 분배 정의 💼🌊',
    title: '해양 수상구조대 AI 인재 선발 시스템',
    situation: '여름 해수욕장 AI 수상구조대원 채용 시스템이 도입되었습니다. 지난 10년간의 과거 구조 데이터를 학습한 AI는 체력이 뛰어난 특정 성별/연령대의 합격률을 높게 제시합니다. 하지만 이로 인해 사회적 약자나 다양한 배경의 지원자가 기회를 얻지 못할 수 있습니다.',
    beachAnalogy: '🌊 해변 구조대원을 뽑을 때 AI가 기존에 잘했던 사람만 뽑아야 할까요, 아니면 다양성과 기회의 공정함을 지켜야 할까요?',
    optionA: {
      key: 'A',
      title: '능력과 성과 중심의 기계적 데이터 공정성을 따른다',
      description: '과거 데이터가 검증한 최적의 구조 성공률과 최고 능력 수치만을 기준으로 공정하게 정량 선발합니다.',
      dimensionValue: 'J',
      theoryTag: '존 롤스의 차등 원칙 & 능률주의'
    },
    optionB: {
      key: 'B',
      title: '사회적 배려와 취약 계층의 참여 기회를 보장한다',
      description: '데이터의 편향 가능성을 교정하고 차별 없는 따뜻한 기회 제공 및 지역 사회의 포용성을 우선합니다.',
      dimensionValue: 'C',
      theoryTag: '배려 윤리 (Ethics of Care)'
    },
    explanation: '데이터 기반 알고리즘의 편향성(Algorithmic Bias) 이슈입니다. 수치적 정밀성과 정의(Justice)만을 좇을 경우 차별이 고착화될 수 있으며, 맥락적 배려(Care)를 고려하면 알고리즘에 적극적 조치(Affirmative Action)를 반영하게 됩니다.'
  },
  {
    id: 3,
    category: 'AI 자율 판단 & 인간 통제 🤖🌴',
    title: '여름철 해일 경보 스마트 쉘터 AI의 판단',
    situation: '갑작스러운 해일 위험이 감지되었을 때, 스마트 해변 AI 쉘터가 인간 구호대장의 승인 없이 스스로 쉘터 문을 폐쇄하여 외부 위험을 차단할 수 있도록 자율권을 주어야 할까요?',
    beachAnalogy: '🌴 파도가 갑자기 거세질 때, 컴퓨터 AI가 스스로 판단해 대피소 문을 닫게 할까요, 사람이 직접 확인 후 누르게 할까요?',
    optionA: {
      key: 'A',
      title: 'AI에게 완전한 자율적 판단 및 즉각 대응 권한을 부여한다',
      description: '인간의 판단 지연으로 인한 골든타임 상실을 막기 위해 초고속 자율 의사결정을 허용합니다.',
      dimensionValue: 'A',
      theoryTag: '기술 자율성 및 실용주의'
    },
    optionB: {
      key: 'B',
      title: '반드시 인간 관리자의 최종 승인(Human-in-the-loop)을 거친다',
      description: '오작동 시 인간이 고립될 위험을 방지하기 위해 최종 통제권은 언제나 인간에게 둡니다.',
      dimensionValue: 'S',
      theoryTag: '인간 중심성 & 통제 보장'
    },
    explanation: 'AI 자율성(Autonomy) 대 인간 통제력(Human Control)의 논쟁입니다. 신속한 자동 대응의 유용성과 인간 오버라이드(Override) 권한 확보 사이의 균형이 안전 기준의 핵심입니다.'
  },
  {
    id: 4,
    category: 'AI 추천 & 데이터 투명성 🔍🐬',
    title: '해변 관광객을 위한 AI 맞춤 맛집 알고리즘',
    situation: '해변 관광용 AI 가이드 앱이 관광객에게 상점을 추천합니다. 상점의 추천 이유(알고리즘 계산 공식, 광고 여부, 개인정보 수집 내역)를 100% 공개하면 처리 속도가 느려지고 소스 코드가 유출될 수 있습니다.',
    beachAnalogy: '🐬 맛있고 재미있는 장소를 추천해 줄 때, 알고리즘이 왜 그 장소를 골랐는지 꼼꼼하게 다 설명해 주어야 할까요?',
    optionA: {
      key: 'A',
      title: '추천 원리와 정보 수집 내역을 완전히 투명하게 공개한다',
      description: '사용자의 알 권리와 가이드라인 준수를 위해 설명 가능한 AI(XAI)로 설계합니다.',
      dimensionValue: 'T',
      theoryTag: '설명 가능성 (Explainability) & 투명성'
    },
    optionB: {
      key: 'B',
      title: '개인정보 유출 방지와 추천 시스템의 실용적 성능을 우선한다',
      description: '복잡한 설명보다는 빠른 속도, 정확도, 서비스 편의성과 기업 보안을 우선합니다.',
      dimensionValue: 'P',
      theoryTag: '효율성 & 프라이버시 보호'
    },
    explanation: '설명 가능성(Explainability/Transparency) 대 성능 및 비밀성(Privacy/Utility) 간의 트레이드오프입니다. 블랙박스 AI 모델의 은폐성을 해결하기 위해 투명성 의무화 요구가 높아지고 있습니다.'
  },
  {
    id: 5,
    category: 'AI 미술 & 저작권 윤리 🎨🐚',
    title: '해변 포스터 공모전의 생성형 AI 작품 출품',
    situation: '여름 해변 환경보호 포스터 공모전에 한 학생이 생성형 AI로 3초 만에 그린 고화질 그림을 제출하여 1등을 차지했습니다. 수개월간 손으로 그린 미술가들의 항의가 이어지고 있습니다.',
    beachAnalogy: '🐚 손으로 직접 그린 그림과 AI가 순식간에 그린 예쁜 바다 그림 중 어떤 것에 정당한 노력을 인정해야 할까요?',
    optionA: {
      key: 'A',
      title: 'AI 활용은 시대적 도구일 뿐, 결과물과 대중적 영향력이 중요하다',
      description: '새로운 기술을 적극적으로 도입하여 창의성의 지평을 넓힌 결과물 자체를 평가합니다.',
      dimensionValue: 'U',
      theoryTag: '결과주의 & 혁신 실용주의'
    },
    optionB: {
      key: 'B',
      title: '인간의 정직한 창작 과정과 수공예적 노력을 보호해야 한다',
      description: '학습 데이터의 창작자 저작권과 정직한 기여 과정을 윤리적 핵심 가치로 보호합니다.',
      dimensionValue: 'D',
      theoryTag: '노력 가치론 & 저작권 정당성'
    },
    explanation: '생성형 AI(Generative AI)의 창작성과 인간 창작자의 저작권 보호 문제입니다. 저작권 침해 우려와 기여도 기준에 대한 윤리적 합의가 요구됩니다.'
  },
  {
    id: 6,
    category: 'AI 딥페이크 & 표현의 자유 📸🦀',
    title: '해수욕장 합성 딥페이크 숏폼 콘텐츠 규제',
    situation: '유명 해변에서 AI를 이용해 친구들과 연예인을 합성한 유쾌한 딥페이크 바캉스 영상이 SNS에서 폭발적 인기를 끌고 있습니다. 자율적인 유머 표현인지, 오남용 방지를 위한 엄격한 사전 워터마크 표시 및 차단이 필요한지 논란입니다.',
    beachAnalogy: '🦀 재미있는 해변 합성 영상을 마음껏 만드는 재미와 거짓 정보 예방 중 무엇이 더 중요할까요?',
    optionA: {
      key: 'A',
      title: '창의적 표현과 개개인의 자유로운 AI 활용을 존중한다',
      description: '지나친 사후 규제보다는 이용자 자율 윤리와 표현의 자유를 최우선으로 보호합니다.',
      dimensionValue: 'A',
      theoryTag: '표현의 자유 & 개인 자율권'
    },
    optionB: {
      key: 'B',
      title: '허위정보 및 합성 악용을 막기 위해 강한 사전 안전 규제를 도입한다',
      description: '식별 가능한 강제 워터마크 및 사전 탐지 필터링으로 피해 발생을 철저히 차단합니다.',
      dimensionValue: 'S',
      theoryTag: '예방 원칙 (Precautionary Principle)'
    },
    explanation: '딥페이크(Deepfake) 기술의 오남용 방지와 표현의 자율성 문제입니다. 기술적 안전 조치(워터마크, 탐지)와 개인 자율성 사이의 정교한 정책이 필요합니다.'
  },
  {
    id: 7,
    category: 'AI 응급 진단 & 의료 윤리 🩺🏖️',
    title: '여름철 해변 응급실 AI 의료 진단 알고리즘',
    situation: '해수욕장 긴급 의무실에 열사병과 해파리 쏘임 환자가 몰렸습니다. AI 진단 의무 시스템이 위급도를 자동으로 평가할 때, 평등한 균등 대기 순서를 지켜야 할까요, 생존율 수치 최적화 순서대로 해야 할까요?',
    beachAnalogy: '🏖️ 줄을 먼저 선 순서대로 치료받는 정당함과, AI가 계산한 가장 위험한 환자 먼저 치료하는 효과성 중 무엇이 맞을까요?',
    optionA: {
      key: 'A',
      title: '절차의 정당성과 순차적 공정성을 엄격히 유지한다',
      description: '모든 환자에게 평등한 절차적 공평함(First Come First Served)을 원칙으로 적용합니다.',
      dimensionValue: 'J',
      theoryTag: '절차적 정의론 (Procedural Justice)'
    },
    optionB: {
      key: 'B',
      title: '환자의 맥락적 상태와 아픔에 공감하는 신속 맞춤 케어를 실시한다',
      description: '단순 순서보다는 개별 환자의 고통 경감과 따뜻한 질적 케어를 최우선시합니다.',
      dimensionValue: 'C',
      theoryTag: '상황 윤리 & 배려 윤리'
    },
    explanation: '의료 및 구호 상황에서 기계적 공정성(절차적 정의)과 맥락적 배려(Care/상황 윤리)의 대립입니다.'
  },
  {
    id: 8,
    category: 'AI 정보 공개 & 비밀 보장 🔐⛵',
    title: '해양 생태계 AI 탐사 드론 데이터 공개',
    situation: '해변 오염과 멸종위기 바다거북을 탐지하는 AI 드론이 해안 전체 데이터를 수집했습니다. 모든 해양 생태계 및 관광지 데이터를 대중에게 즉시 오픈해야 할까요, 개인 사생활 및 생태 보호를 위해 제한해야 할까요?',
    beachAnalogy: '⛵ 드론이 찍은 바다 속 풍경과 환경 정보를 누구나 다 보게 해야 할까요, 환경 보호를 위해 일부만 공개할까요?',
    optionA: {
      key: 'A',
      title: '공공 이익과 집단 지성을 위해 알고리즘 및 전체 데이터를 투명 공개한다',
      description: '투명한 데이터 공유가 연구 발전과 시민들의 자발적 참여를 유도합니다.',
      dimensionValue: 'T',
      theoryTag: '오픈 데이터 & 집단지성 투명성'
    },
    optionB: {
      key: 'B',
      title: '악용 위험, 생태계 교란, 개인정보 노출 차단을 위해 안전 가림 처리한다',
      description: '비공개 및 비식별 처리를 통해 프라이버시 보호와 예기치 못한 유해성을 선제 차단합니다.',
      dimensionValue: 'P',
      theoryTag: '데이터 프라이버시 & 보안성'
    },
    explanation: '오픈 소스 / 데이터 공개(Transparency)와 데이터 사생활 및 안전성(Privacy/Security)의 윤리적 나침반입니다.'
  }
];
