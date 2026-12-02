export type PageId = 'main' | 'world' | 'ship' | 'mecha' | 'characters' | 'systems';

export interface ExpressionVariant {
  code: string;
  label: string;
}

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  rankOrIdentity: string;
  ageGender?: string;
  mbti?: string;
  faction: '충무공함' | '크라투스 대제성';
  appearance: string;
  personality: string;
  duties: string[];
  principles: string[];
  speechStyle?: string;
  restrictions?: string[];
  primaryImageCode?: string;
  expressions: ExpressionVariant[];
}

export interface MechaSpec {
  id: string;
  name: string;
  type: string;
  initialCount: number;
  imageCode: string;
  combatRoles: string[];
  notes: string[];
  individualPowerNote: string;
}

export interface ShipFacility {
  id: string;
  name: string;
  imageCode?: string;
  role: string;
  details: string[];
}

export interface TimelineEvent {
  id: string;
  era: string;
  title: string;
  summary: string;
  details: string[];
}

export interface EnemyEntry {
  id: string;
  name: string;
  category: '크라투스 대제성' | '우주해적' | '우주 생명체' | '미확인 / 일반 조우';
  imageCode?: string;
  description: string;
  traits: string[];
}

export interface ActionSystemItem {
  id: string;
  order: string;
  name: string;
  summary: string;
  targets: string[];
  rules: string[];
}

export interface SearchResultItem {
  id: string;
  title: string;
  category: string;
  pageId: PageId;
  subTab?: string;
  itemId?: string;
  snippet: string;
}
