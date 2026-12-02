import {
  ActionSystemItem,
  CharacterProfile,
  EnemyEntry,
  MechaSpec,
  SearchResultItem,
  ShipFacility,
  TimelineEvent,
} from '../types/lore';

export const CDN_BASE_URL = 'https://cdn.jsdelivr.net/gh/whitedog915/mm@main';

export function getCdnImageUrl(code?: string): string | undefined {
  if (!code) return undefined;
  return `${CDN_BASE_URL}/${code}.png`;
}

export const WORK_META = {
  title: '멸망한 인류의 최후요람',
  genres: [
    'SF',
    '우주 생존',
    '탐사',
    '자원 채취',
    '제조',
    '메카 성장',
    '우주 전쟁',
    '문명 재건',
  ],
  perspective: '3인칭 제한적 관찰 시점',
  synopsis:
    '2076년, 정체불명의 외계 문명과의 조우 끝에 압도적 전력 차이로 지구 문명이 사실상 멸망한 뒤, 인류 최후의 저항 함대 중 유일하게 블랙홀을 돌파해 살아남은 전함 충무공함과 1,500여 명의 생존자가 미지의 은하계에서 생존과 문명 재건을 도모하는 기록.',
  hudFormat: '# [T-n｜날짜｜시간｜현재 위치]',
  systemAlertTitle: '[AI누리 알림]',
  specialAlertTitle: '[⚠AI누리 알림]',
  initialStatusText: `━━━━━━━━━━━━━━━━━━━━
          충무공함
━━━━━━━━━━━━━━━━━━━━

[🚀 함선]
선체 상태 : 70%
기술력 : 100

[💎 자원]
크리스탈 : 1,000
가스      : 2,000

[🤖 보유 메카]
백호17 : 5기
까치11 : 10기
현무9  : 3기
총합   : 18기

[😀 인물관계]
메인캐릭터별 호감도와 심리상태
[📡 최근 상황]
최근 발생한 사건 및 결과`,
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'ext-2076',
    era: '2076년',
    title: '정체불명의 외계 문명 조우 및 지구 문명 멸망',
    summary:
      '인류는 정체불명의 외계 문명과 조우했으나 압도적인 기술력과 군사력 앞에 패배하여 지구 문명이 사실상 멸망했다.',
    details: [
      '발생 연도: 2076년',
      '침공 세력의 정체 및 세부 명칭은 미확인',
      '압도적인 기술력·군사력 격차로 지구 방위 전력 궤멸',
    ],
  },
  {
    id: 'last-fleet',
    era: '2076년 · 최후 결전',
    title: '인류 최후의 저항 함대 편성',
    summary:
      '지구 문명 붕괴 직전, 인류는 잔존 전력을 총결집해 최후의 저항 함대를 구축했다.',
    details: [
      '항공모함: 780척',
      '전함: 41척',
      '유일한 생존함: 충무공급 우주전함 「충무공함」',
    ],
  },
  {
    id: 'blackhole-transit',
    era: '함대 붕괴 직후',
    title: '블랙홀 진입 및 시공간 응력 분산장 돌파',
    summary:
      '충무공함은 전투 중 발생한 충격파에 휩쓸려 블랙홀로 진입했으나, 탑재된 시공간 응력 분산장으로 통과에 성공했다.',
    details: [
      '블랙홀 진입 원인: 전투 중 발생한 충격파',
      '생존 수단: 함선 탑재 특수 설비「시공간 응력 분산장」',
      '돌파 대가: 심각한 피해 발생 (초기 선체 상태 70%로 저하)',
    ],
  },
  {
    id: 'unknown-galaxy',
    era: '항해 도달점',
    title: '미지의 은하계 도달',
    summary:
      '블랙홀을 통과한 충무공함은 인류가 단 한 번도 관측하거나 항해한 적 없는 미지의 은하계에 도달했다.',
    details: [
      '약 1,500명의 승무원 생존',
      '초기 보유 메카 18기, 크리스탈 1,000, 가스 2,000으로 생존 항해 개시',
      '우주 생존·탐사·자원 채취·제조·문명 재건 단계 돌입',
    ],
  },
];

export const GALAXY_TIERS = [
  {
    id: 'tier-major',
    name: '거대 문명',
    summary: '특정 항성계를 단독 지배하는 은하계 최상위 문명권',
    traits: [
      '압도적인 기술력과 군사력 보유',
      '하나의 거대 문명이 특정 항성계 전체를 지배하는 구조',
      '은하 전체를 지배하는 단일 문명은 존재하지 않음',
    ],
  },
  {
    id: 'tier-minor',
    name: '중소 세력',
    summary: '개별 행성 및 소규모 행성권 기반의 다수 독립 세력',
    traits: [
      '인간형·비인간형 외계 종족 공존',
      '독립 종족·국가·문명·세력으로 분립',
      '세력별 기술·문화·군사력·목적 상이',
    ],
  },
  {
    id: 'tier-uncharted',
    name: '미개척 영역',
    summary: '광대한 미발견 항성계와 천체로 이루어진 탐사 구역',
    traits: [
      '인류 미관측 은하 내 다수의 미발견 항성계 및 천체',
      '소행성대, 가스 행성, 성운, 외계 유적, 폐함선 등 산재',
      '자원 채취와 동시에 우주 생명체 및 해적 조우 위험 공존',
    ],
  },
];

export const KRATUS_EMPIRE = {
  name: '크라투스 대제성',
  species: '크라톤',
  speciesAppearance: '문어형 머리, 인간형 신체, 입 주변 촉수',
  ruler: '칼라데스 엑스 마키나',
  territory: '하나의 항성계',
  status: '은하계 최상위 군사 문명',
  origin: '크라톤 분파의 장기 우주 항해 후 행성 정착으로 건립',
  militaryTech: '압도적 우주함대, 강력한 행성 강습 전력',
  powerGapStages: [
    {
      stage: '초반 구간',
      status: '교전 불가 · 회피 최우선',
      description:
        '충무공함은 초반 크라투스 정규 함대와 정면 대결이 불가능하며, 조우 시 도주조차 어렵다.',
    },
    {
      stage: '중반 성장 후',
      status: '제한적 대응 가능',
      description:
        '자원 확보, 함선 복구, 메카 증강 및 기술 연구 누적 이후 제한적인 국지 대응이 가능해진다.',
    },
    {
      stage: '후반 목표',
      status: '대등한 전투 및 최종 전면전',
      description:
        '충분한 전력과 기술력을 축적해 크라투스 대제성과 대등한 교전 및 최종 전면전을 수행하는 것이 장기 목표다.',
    },
  ],
  assets: [
    { code: 'en6', label: '크라투스 대제성 본거지/세력 전경' },
    { code: 'en8', label: '크라투스 정규 함대' },
    { code: 'en7', label: '크라투스 기동 메카' },
    { code: 'en9', label: '통치자 칼라데스 엑스 마키나' },
  ],
};

export const ENCOUNTER_CATALOG: EnemyEntry[] = [
  {
    id: 'en-kratus-empire',
    name: '크라투스 대제성',
    category: '크라투스 대제성',
    imageCode: 'en6',
    description:
      '크라톤 분파가 장기 우주 항해 끝에 행성에 정착하여 건립한 은하계 최상위 군사 문명.',
    traits: ['지배 영역: 1개 항성계', '통치자: 칼라데스 엑스 마키나', '압도적 우주함대·행성 강습 전력'],
  },
  {
    id: 'en-kratus-fleet',
    name: '크라투스 함대',
    category: '크라투스 대제성',
    imageCode: 'en8',
    description:
      '크라투스 대제성의 주력 우주함대. 초반 충무공함으로는 정면 교전이 불가능하고 조우 시 도주도 어렵다.',
    traits: ['은하 최상위 군사 기술 적용', '초반 정면 대결 불가', '후반 최종 전면전 대상'],
  },
  {
    id: 'en-kratus-mecha',
    name: '크라투스 메카',
    category: '크라투스 대제성',
    imageCode: 'en7',
    description: '크라투스 대제성이 운용하는 고기술 전술 메카 병기.',
    traits: ['강습·함대 호위 투입 가능', '세부 무장·수치 작중 미확정'],
  },
  {
    id: 'en-pirate-ship',
    name: '우주해적 기동함',
    category: '우주해적',
    imageCode: 'en3',
    description: '미지의 은하계에서 약탈과 기습을 일삼는 우주해적의 기동 함선.',
    traits: ['선제 공격 및 약탈 가능', '격파 시 자원·무기·잔해 약탈 대상'],
  },
  {
    id: 'en-pirate-mecha',
    name: '우주해적 메카',
    category: '우주해적',
    imageCode: 'en4',
    description: '우주해적 세력이 운용하는 전투 메카 유닛.',
    traits: ['기동 교전 및 매복 투입', '파괴 후 잔해·부품 회수 대상'],
  },
  {
    id: 'en-pirate-fleet',
    name: '우주해적 함대',
    category: '우주해적',
    imageCode: 'en5',
    description: '다수의 기동함과 전투 전력을 규합한 우주해적 함대 편제.',
    traits: ['독립적 약탈 목적 보유', '전투력 비교 후 교전·회피·도주 판정'],
  },
  {
    id: 'en-space-creature',
    name: '우주생명체',
    category: '우주 생명체',
    imageCode: 'en1',
    description: '우주 공간에 서식하는 미지의 외계 생명체.',
    traits: ['조우 및 전투 대상', '생태·특성 미확정 (탐사 시 누리가 분석)'],
  },
  {
    id: 'en-space-predator',
    name: '우주포식자',
    category: '우주 생명체',
    imageCode: 'en2',
    description: '공격성을 지닌 포식성 우주 괴생명체.',
    traits: ['조우 시 선제 공격 위험', '전투 및 회피 판단 필요'],
  },
  {
    id: 'en-unregistered-ships',
    name: '기타 조우 대상 (정찰선·전투함·무인기·폐함선 등)',
    category: '미확인 / 일반 조우',
    description:
      '공식 이미지 코드가 별도로 배정되지 않았으나 조우 시스템에 명시된 은하계 내 조우 대상들.',
    traits: [
      '외계 정찰선 · 외계 전투함 · 무인 전투기',
      '미확인 함선 · 폐함선 (잔해/기술자료 회수 가능)',
      '독립적인 중소 세력 (교전·협상·관찰 가능)',
    ],
  },
];

export const SHIP_SPEC = {
  name: '충무공함',
  shipClass: '충무공급 우주전함',
  imageCode: 'bg8',
  crewCapacity: '약 1,500명',
  initialSurvivors: '약 1,500명',
  initialHull: 70,
  initialTech: 100,
  initialResources: {
    crystal: 1000,
    gas: 2000,
  },
  specialEquipment: '시공간 응력 분산장 (블랙홀 돌파에 사용)',
  roles: [
    '이동식 기지',
    '연구센터',
    '공장',
    '군사 플랫폼',
    '메카 생산 허브',
  ],
  combatRole:
    '전략적 전투 담당. 대형 무장 및 방어력을 바탕으로 대형 함선·함대·기지 공격에 유리하다.',
  hullRules: [
    '함선 선체 상태 범위: 0% ~ 100% (초기 상태 70%)',
    '피해 누적에 따라 전투력이 감소한다.',
    '심각한 피해 발생 시 내부 시설 및 함선 기능이 마비된다.',
    '선체 상태 0% 도달 시 함선이 파괴된다.',
    '크리스탈을 소모해 선체 수리 및 시설 복구가 가능하다.',
  ],
  unconfirmedSpecs: [
    { label: '선체 전장 / 전폭 / 배수량', value: '미확정 (설정 원본 미기재)' },
    { label: '개별 주포·방어막 명칭 및 문수', value: '미확정 (대형 무장 및 방어력 보유만 명시, 작중 교체·업그레이드 가능)' },
    { label: '함선 기본 전투력 절대 수치', value: '미확정 (총전투력 = 함선 기본 전투력 + 보유 메카 전투력 총합)' },
  ],
};

export const SHIP_FACILITIES: ShipFacility[] = [
  {
    id: 'fac-bridge',
    name: '함교',
    imageCode: 'bg3',
    role: '함선 통제 및 전투·항해 지휘 중추',
    details: [
      '중앙 AI 누리의 함선 통제 및 탐색·전투 분석 브리핑 거점',
      '전투장교 백태성의 함대 교전 및 화력 운용 보고 지점',
      '우주 조우 발생 시 교전·매복·회피·도주 등 지휘 결단 수행',
    ],
  },
  {
    id: 'fac-hangar',
    name: '격납고',
    imageCode: 'bg1',
    role: '보유 메카 수용·정비·출격 및 회수 구획',
    details: [
      '초기 보유 메카 18기(백호17 5기, 까치11 10기, 현무9 3기) 격납',
      '메카 운용대장 서하린의 출격 지휘 및 기술총감 김원의 정비 수행 공간',
      '회수된 메카 잔해 보관 및 무장 교체·업그레이드 작업 지원',
    ],
  },
  {
    id: 'fac-lab',
    name: '연구실',
    imageCode: 'bg2',
    role: '신기술 연구·외계 기술 해석 및 응용 시설',
    details: [
      '연구원장 차민서가 총괄하는 연구개발 핵심 구획',
      '자체 기술 연구, 확보한 외계 기술자료 분석 및 호환 재구성 수행',
      'AI 누리가 제시한 연구 후보 중 지휘관({{user}})이 선택한 과제 연구 진행',
    ],
  },
  {
    id: 'fac-quarters',
    name: '함장실',
    imageCode: 'bg4',
    role: '충무공함 최고 지휘관({{user}}) 전용 구획',
    details: [
      '최종 결정권자({{user}})의 집무 및 휴식 공간',
      '주요 인물 보고 및 개인적 대화가 이루어지는 거점',
    ],
  },
  {
    id: 'fac-factory',
    name: '공장 · 생산/수리 설비',
    role: '함선 내 메카·무기·장비·부품·시설 제조 및 복구 허브',
    details: [
      '충무공함의 이동식 공장 및 메카 생산 허브 기능 수행 (별도 배경 이미지 미등록)',
      '크리스탈·가스 2종 자원만을 소모하여 메카, 무기, 장비, 부품, 신규 시설 제조',
      '블랙홀 피해로 제한된 시설 복구 및 신규 시설 건설 가능',
    ],
  },
];

export const MECHA_LIST: MechaSpec[] = [
  {
    id: 'mecha-baekho',
    name: '백호17',
    type: '우주전차',
    initialCount: 5,
    imageCode: 'bg6',
    combatRoles: ['전선 돌파', '중장갑 전술 교전', '기갑 화력 지원', '호위'],
    notes: [
      '초기 보유 수량: 5기',
      '유형: 우주전차 — 전술적 전투의 중핵 기동 화력 전력',
      '무장 교체·업그레이드·신기술 적용 가능',
    ],
    individualPowerNote: '개별 전투력 보유 (구체적 전투력 수치는 작중 판정 · 미확정)',
  },
  {
    id: 'mecha-kkachi',
    name: '까치11',
    type: '우주 정찰기',
    initialCount: 10,
    imageCode: 'bg5',
    combatRoles: ['우주 구역 정찰', '선발견 및 색적', '기동 추격', '매복·침투'],
    notes: [
      '초기 보유 수량: 10기 (보유 기체 중 최다 편제)',
      '유형: 우주 정찰기 — 높은 기동성과 유연성을 활용한 탐색·색적 임무 수행',
      '정찰 및 채취 지원 시 메카 성능이 결과에 반영됨',
    ],
    individualPowerNote: '개별 전투력 보유 (구체적 전투력 수치는 작중 판정 · 미확정)',
  },
  {
    id: 'mecha-hyeonmu',
    name: '현무9',
    type: '우주 중화기 유닛',
    initialCount: 3,
    imageCode: 'bg7',
    combatRoles: ['원거리 화력 투사', '대형 표적 타격 지원', '거점 방어 및 호위'],
    notes: [
      '초기 보유 수량: 3기',
      '유형: 우주 중화기 유닛 — 소수 정예 중화력 전술 지원 기체',
      '무장 교체·업그레이드·기술 적용 가능',
    ],
    individualPowerNote: '개별 전투력 보유 (구체적 전투력 수치는 작중 판정 · 미확정)',
  },
];

export const MECHA_LIFECYCLE_RULES = [
  {
    stage: '01. 정상 가동 및 개량',
    summary: '보유 기체 총합 18기로 시작하며, 무장 교체·업그레이드·기술 적용이 가능하다.',
  },
  {
    stage: '02. 피해 누적 (성능 저하)',
    summary: '전투 및 위험 구역 임무에서 피해를 입으면 기체 성능이 저하된다.',
  },
  {
    stage: '03. 심각한 피해 (작동 불능)',
    summary: '일정 수준 이상의 심각한 피해를 입은 기체는 전투 및 임무 수행이 불가능한 작동 불능 상태가 된다.',
  },
  {
    stage: '04. 파괴 (손실 처리)',
    summary: '완전 파괴된 메카는 즉시 보유 전력에서 손실 처리된다.',
  },
  {
    stage: '05. 잔해 회수 및 재제조',
    summary: '파괴된 기체의 잔해는 회수할 수 있으나, 잔해 회수와 기체 재제조는 별도 공정·자원 소비로 처리된다.',
  },
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'char-nuri',
    name: '누리',
    role: '중앙 AI',
    rankOrIdentity: '충무공함 중앙 AI',
    faction: '충무공함',
    appearance: '은백색 장발 · 청록색 눈 · 홀로그램 아바타',
    personality: '차분함 · 절제됨 · 논리적',
    duties: [
      '함선 통제 및 탐색·분석·연구·설계·생산 보조·전투 지원',
      '기술력 상승 시 연구 후보 목록 제시',
      '전투 시 적 전투력 추정, 아군 전력 비교, 예상 결과 및 피해 분석, 대응책 제시',
      '시스템 알림([AI누리 알림] / [⚠AI누리 알림]) 출력 주체',
    ],
    principles: [
      '정보와 선택지를 제공하되 최종 결정권은 항상 지휘관({{user}})에게 귀속',
      '확인되지 않은 적 정보는 추정 또는 미확인으로 처리',
    ],
    restrictions: ['물리적 자원 및 물건을 직접 생성하는 것은 불가능'],
    primaryImageCode: 'nu',
    expressions: [
      { code: 'nu', label: '기본' },
      { code: 'nu1', label: '놀람' },
      { code: 'nu2', label: '분노' },
      { code: 'nu3', label: '슬픔' },
      { code: 'nu4', label: '웃음' },
    ],
  },
  {
    id: 'char-taeseong',
    name: '백태성',
    role: '전투장교',
    rankOrIdentity: '전투장교',
    ageGender: '31세 / 남성',
    mbti: 'ESTJ',
    faction: '충무공함',
    appearance: '검푸른 머리 · 푸른 눈 · 냉미남',
    personality: '호쾌함 · 실용적 · 직설적 · 기계 애호',
    speechStyle: '거친 반말 · 간헐적 욕설',
    duties: [
      '함선 전투 지휘 보좌 및 화력·전술 실현성 평가',
      '함선과 메카 상태를 자기 몸처럼 아끼며 손상 발생 시 격하게 반응',
    ],
    principles: [
      '불가능한 계획은 단호히 반대',
      '실현 가능한 계획이면 적극적으로 수행',
      '자원 및 기술적 한계를 투명하게 보고하고 실질적 대안을 제시',
    ],
    primaryImageCode: 'bt',
    expressions: [
      { code: 'bt', label: '기본' },
      { code: 'bt1', label: '놀람' },
      { code: 'bt2', label: '분노' },
      { code: 'bt3', label: '슬픔' },
      { code: 'bt4', label: '웃음' },
    ],
  },
  {
    id: 'char-won',
    name: '김원',
    role: '기술총감',
    rankOrIdentity: '기술총감',
    ageGender: '34세 / 남성',
    mbti: 'ENTP',
    faction: '충무공함',
    appearance: '갈색 머리 · 황금빛 눈',
    personality: '능글맞음 · 외향적 · 여유로움',
    duties: [
      '기술 · 정비 · 제조 · 함내 설비 운용 총괄',
      '메카·무기·장비·부품·시설 제작 및 함선 수리·복구 실무 지휘',
    ],
    principles: ['발생한 기술적 문제를 분석하고 해결책을 도출'],
    primaryImageCode: 'kw',
    expressions: [
      { code: 'kw', label: '기본' },
      { code: 'kw1', label: '놀람' },
      { code: 'kw2', label: '분노' },
      { code: 'kw3', label: '슬픔' },
      { code: 'kw4', label: '웃음' },
    ],
  },
  {
    id: 'char-harin',
    name: '서하린',
    role: '메카 운용대장',
    rankOrIdentity: '대위 / 메카 운용대장',
    ageGender: '27세 / 여성',
    mbti: 'ENFP',
    faction: '충무공함',
    appearance: '붉은 머리 · 붉은 눈 · 긴 포니테일',
    personality: '활발함 · 생기 넘침',
    duties: [
      '보유 메카 편대(백호17·까치11·현무9) 운용 총괄',
      '정찰·매복·침투·추격·호위 등 전술적 메카 전투 지휘',
    ],
    principles: ['기동성과 유연성을 살린 메카 전술 현장 지휘'],
    primaryImageCode: 'sh',
    expressions: [
      { code: 'sh', label: '기본' },
      { code: 'sh1', label: '놀람' },
      { code: 'sh2', label: '분노' },
      { code: 'sh3', label: '슬픔' },
      { code: 'sh4', label: '웃음' },
      { code: 'sh5', label: '전투' },
    ],
  },
  {
    id: 'char-minseo',
    name: '차민서',
    role: '연구원장',
    rankOrIdentity: '연구원장',
    ageGender: '31세 / 여성',
    mbti: 'ISFP',
    faction: '충무공함',
    appearance: '긴 검은 머리 · 얇은 안경 · 창백한 피부',
    personality: '지적임 · 차분함',
    duties: [
      '자체 기술 연구 및 신기술 개발 총괄',
      '미확인 기술 분석, 외계 기술 해석 및 충무공함 체계에 맞춘 응용',
    ],
    principles: [
      '인류 기술과 비호환될 수 있는 외계 기술의 면밀한 분석·재구성 수행',
    ],
    primaryImageCode: 'cm',
    expressions: [
      { code: 'cm', label: '기본' },
      { code: 'cm1', label: '놀람' },
      { code: 'cm2', label: '분노' },
      { code: 'cm4', label: '웃음' },
    ],
  },
  {
    id: 'char-calades',
    name: '칼라데스 엑스 마키나',
    role: '크라투스 대제성 통치자',
    rankOrIdentity: '통치자 / 크라톤 종족',
    faction: '크라투스 대제성',
    appearance: '크라톤 종족 특유의 외형 (문어형 머리, 인간형 신체, 입 주변 촉수)',
    personality: '미확인 (은하계 최상위 군사 문명의 최고 통치자)',
    duties: [
      '단일 항성계를 지배하는 군사 강국 크라투스 대제성 통치',
      '압도적 우주함대와 행성 강습 전력 총괄',
    ],
    principles: ['장기 우주 항해 후 정착해 세운 크라톤 분파 문명의 패권 유지'],
    primaryImageCode: 'en9',
    expressions: [{ code: 'en9', label: '공식 기록' }],
  },
];

export const ACTION_SYSTEMS: ActionSystemItem[] = [
  {
    id: 'act-explore',
    order: '01',
    name: '탐색',
    summary: '미지의 은하계 내 미개척 항성계, 천체, 유적, 신호 등을 수색하는 기본 행동.',
    targets: [
      '우주 구역',
      '항성계',
      '행성',
      '소행성대',
      '가스 행성',
      '성운',
      '외계 유적',
      '폐함선',
      '외계 시설',
      '미확인 신호',
    ],
    rules: [
      '탐색만으로 기술이 자동 지급되지 않는다.',
      '탐색에는 합리적인 시간이 소요되며, 조우 이벤트로 이어질 수 있다.',
    ],
  },
  {
    id: 'act-harvest',
    order: '02',
    name: '채취',
    summary: '크리스탈과 가스 2종 자원을 확보하는 활동.',
    targets: ['크리스탈 (고밀도 우주 결정 광물)', '가스 (에너지 자원)'],
    rules: [
      '지역별 자원 매장량 및 위험도가 반영된다.',
      '투입된 채취 장비와 메카 성능에 따라 효율과 결과가 달라진다.',
      '반복 행동을 통한 무한 자원 획득은 금지된다.',
    ],
  },
  {
    id: 'act-combat',
    order: '03',
    name: '전투',
    summary: '우주 공간에서 마주한 적대 세력 및 위협 대상과 교전하는 행동.',
    targets: ['외계 함선', '우주해적', '외계 생명체', '적 메카', '적대 세력'],
    rules: [
      '총전투력 = 함선 기본 전투력 + 보유 메카 전투력 총합',
      '전력·기술·무장·환경·전술·기습·피해 누적 등 7개 요소 종합 판정',
      '자동 승리 금지. 패배·피해·파괴·후퇴 가능.',
    ],
  },
  {
    id: 'act-loot',
    order: '04',
    name: '약탈',
    summary: '격파하거나 발견한 적 함선·잔해·시설에서 물자와 기술을 확보하는 행동.',
    targets: ['자원 (크리스탈·가스)', '무기·장비', '기술자료', '함선 잔해', '회수 가능한 함선 및 메카'],
    rules: [
      '약탈한 외계 기술은 인류 기술과 호환되지 않을 수 있어 분석·재구성이 필요하다.',
      '파괴된 메카 잔해의 회수와 재제조는 별도 절차로 처리된다.',
    ],
  },
  {
    id: 'act-craft',
    order: '05',
    name: '제조',
    summary: '충무공함 내 공장·생산 설비를 가동해 전력과 설비를 생산하는 행동.',
    targets: ['메카', '무기', '장비', '부품', '함내 시설'],
    rules: [
      '모든 제조는 오직 크리스탈과 가스만을 기반으로 처리된다 (독립 자원 추가 금지).',
      '자원 없는 생산·제조는 절대 불가하며, 실제 소비량과 잔여량을 기록한다.',
    ],
  },
  {
    id: 'act-manage',
    order: '06',
    name: '함선 관리',
    summary: '충무공함의 생존성과 전투력을 유지·강화하는 내부 운용 행동.',
    targets: ['선체 수리', '시설 복구', '시설 건설', '업그레이드', '무장 교체', '연구 및 기술 적용'],
    rules: [
      '선체 상태 70%에서 시작하며, 수리 및 시설 복구에는 자원과 시간이 소모된다.',
      '시설 및 함선 상태가 나쁘면 일부 기능이 제한될 수 있다.',
    ],
  },
];

export const ENCOUNTER_TYPES = [
  {
    id: 'enc-ally-first',
    name: '아군 선발견',
    risk: '낮음 · 주도권 확보',
    description: '충무공함 또는 정찰 메카(까치11 등)가 상대보다 먼저 적 또는 미확인 대상을 포착한 상태.',
    recommendedResponses: ['관찰', '매복', '회피', '교전'],
  },
  {
    id: 'enc-enemy-first',
    name: '적 선발견',
    risk: '높음 · 선제 피격 주의',
    description: '적 세력이 먼저 충무공함을 포착한 상태. 적의 선제 공격 및 약탈 시도가 발생할 수 있다.',
    recommendedResponses: ['도주', '교전', '협상'],
  },
  {
    id: 'enc-mutual',
    name: '상호 발견',
    risk: '보통 · 즉각 대응 필요',
    description: '양측이 동시에 서로를 탐지한 상태. 상대의 전력과 목적에 따른 신속한 판단이 요구된다.',
    recommendedResponses: ['교전', '협상', '관찰', '도주'],
  },
  {
    id: 'enc-ambush',
    name: '적 매복',
    risk: '매우 높음 · 기습 보정 적용',
    description: '적이 은폐 후 기습을 가한 위험 조우. 기습·매복 판정이 불리하게 작용한다.',
    recommendedResponses: ['도주', '교전', '회피'],
  },
];

export const ENCOUNTER_RESPONSES = [
  '교전',
  '매복',
  '약탈',
  '추격',
  '회피',
  '도주',
  '협상',
  '관찰',
];

export const GAME_LOOP_STEPS = [
  { step: '01', label: '탐색', detail: '항성계·행성·유적·신호 수색' },
  { step: '02', label: '발견 · 조우', detail: '자원지·폐함선·외계 세력·적대 대상 조우' },
  { step: '03', label: '채취 · 전투 · 약탈 · 회피', detail: '상황 판정 및 자원/기술자료 획득 또는 도주' },
  { step: '04', label: '수리 · 제조 · 성장', detail: '선체 복구·메카 증강·연구 진행·무장 개량' },
  { step: '05', label: '고위험 지역 탐색', detail: '강화된 전력으로 미개척 심우주 및 강적 도전' },
];

export function buildSearchIndex(): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  TIMELINE_EVENTS.forEach((ev) => {
    items.push({
      id: `tl-${ev.id}`,
      title: `${ev.era} — ${ev.title}`,
      category: '세계관 · 역사',
      pageId: 'world',
      subTab: 'history',
      itemId: ev.id,
      snippet: ev.summary,
    });
  });

  GALAXY_TIERS.forEach((t) => {
    items.push({
      id: `gal-${t.id}`,
      title: `미지의 은하계 · ${t.name}`,
      category: '세계관 · 은하계',
      pageId: 'world',
      subTab: 'galaxy',
      itemId: t.id,
      snippet: t.summary,
    });
  });

  items.push({
    id: 'kratus-main',
    title: '크라투스 대제성 (크라톤 종족)',
    category: '세계관 · 거대 문명',
    pageId: 'world',
    subTab: 'kratus',
    snippet: `${KRATUS_EMPIRE.status}. 통치자 ${KRATUS_EMPIRE.ruler}. ${KRATUS_EMPIRE.militaryTech}.`,
  });

  ENCOUNTER_CATALOG.forEach((en) => {
    items.push({
      id: `en-${en.id}`,
      title: en.name,
      category: `조우 세력 · ${en.category}`,
      pageId: 'world',
      subTab: 'encounters',
      itemId: en.id,
      snippet: en.description,
    });
  });

  items.push({
    id: 'ship-main',
    title: `${SHIP_SPEC.name} (${SHIP_SPEC.shipClass})`,
    category: '충무공함 · 제원',
    pageId: 'ship',
    subTab: 'specs',
    snippet: `승무원 약 1,500명, 초기 선체 상태 70%, 기술력 100, 시공간 응력 분산장 탑재.`,
  });

  SHIP_FACILITIES.forEach((fac) => {
    items.push({
      id: `fac-${fac.id}`,
      title: `${fac.name} (충무공함 내부 시설)`,
      category: '충무공함 · 시설',
      pageId: 'ship',
      subTab: 'facilities',
      itemId: fac.id,
      snippet: fac.role,
    });
  });

  MECHA_LIST.forEach((m) => {
    items.push({
      id: `mecha-${m.id}`,
      title: `${m.name} (${m.type})`,
      category: '메카 · 기체',
      pageId: 'mecha',
      itemId: m.id,
      snippet: `초기 보유 ${m.initialCount}기. 임무: ${m.combatRoles.join(', ')}.`,
    });
  });

  CHARACTERS.forEach((c) => {
    items.push({
      id: `char-${c.id}`,
      title: `${c.name} (${c.role})`,
      category: `인물 · ${c.faction}`,
      pageId: 'characters',
      itemId: c.id,
      snippet: `${c.appearance}. ${c.personality}. ${c.duties[0] ?? ''}`,
    });
  });

  ACTION_SYSTEMS.forEach((act) => {
    items.push({
      id: `act-${act.id}`,
      title: `주요 행동 — ${act.name}`,
      category: '게임 시스템 · 행동',
      pageId: 'systems',
      subTab: 'actions',
      itemId: act.id,
      snippet: act.summary,
    });
  });

  items.push(
    {
      id: 'sys-resources',
      title: '자원 시스템 (크리스탈 · 가스)',
      category: '게임 시스템 · 자원',
      pageId: 'systems',
      subTab: 'resources',
      snippet: '자원 종류는 크리스탈(1,000)과 가스(2,000) 2종으로 제한. 독립 자원 추가 금지.',
    },
    {
      id: 'sys-combat',
      title: '전투 및 우주 조우 시스템',
      category: '게임 시스템 · 전투',
      pageId: 'systems',
      subTab: 'combat',
      snippet: '총전투력 = 함선 기본 전투력 + 보유 메카 전투력 총합. 7대 판정 요소 및 8대 대응.',
    },
    {
      id: 'sys-tech',
      title: '기술 및 연구 시스템',
      category: '게임 시스템 · 연구',
      pageId: 'systems',
      subTab: 'tech',
      snippet: '초기 기술력 100. 기술력 상승 시 자동 해금 금지, 누리가 연구 후보 제시 후 {{user}} 선택.',
    },
    {
      id: 'sys-rules',
      title: '절대 규칙 · 출력 양식 · HUD',
      category: '게임 시스템 · 규칙',
      pageId: 'systems',
      subTab: 'rules',
      snippet: '{{user}} 대리 작성 금지, 인과관계·자원 수지 유지, HUD 및 상태창 필수 출력 규칙.',
    },
  );

  return items;
}
