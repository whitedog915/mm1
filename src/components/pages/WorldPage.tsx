import { useEffect, useState } from 'react';
import {
  ENCOUNTER_CATALOG,
  GALAXY_TIERS,
  KRATUS_EMPIRE,
  TIMELINE_EVENTS,
} from '../../data/loreData';
import { TacticalImage } from '../TacticalImage';

interface WorldPageProps {
  initialSubTab?: string;
  selectedItemId?: string;
  navNonce?: number;
}

type WorldTab = 'history' | 'galaxy' | 'kratus' | 'encounters';

const WORLD_TABS: { id: WorldTab; label: string }[] = [
  { id: 'history', label: '2076 인류 멸망과 블랙홀' },
  { id: 'galaxy', label: '미지의 은하계' },
  { id: 'kratus', label: '크라투스 대제성' },
  { id: 'encounters', label: '조우 세력 및 대상 도감' },
];

export function WorldPage({ initialSubTab, selectedItemId, navNonce }: WorldPageProps) {
  const [activeTab, setActiveTab] = useState<WorldTab>('history');
  const [selectedEnemyId, setSelectedEnemyId] = useState<string>(
    ENCOUNTER_CATALOG[0].id,
  );
  const [enemyFilter, setEnemyFilter] = useState<string>('전체');

  useEffect(() => {
    if (
      initialSubTab === 'history' ||
      initialSubTab === 'galaxy' ||
      initialSubTab === 'kratus' ||
      initialSubTab === 'encounters'
    ) {
      setActiveTab(initialSubTab);
    }
    if (selectedItemId && ENCOUNTER_CATALOG.some((e) => e.id === selectedItemId)) {
      setSelectedEnemyId(selectedItemId);
    }
  }, [initialSubTab, selectedItemId, navNonce]);

  const filteredEnemies =
    enemyFilter === '전체'
      ? ENCOUNTER_CATALOG
      : ENCOUNTER_CATALOG.filter((e) => e.category === enemyFilter);

  const activeEnemy =
    ENCOUNTER_CATALOG.find((e) => e.id === selectedEnemyId) || ENCOUNTER_CATALOG[0];

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800/90 pb-5">
        <p className="text-xs font-medium text-cyan-400">02 · 세계관 아카이브</p>
        <h2 className="font-display mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
          인류 멸망과 미지의 은하계
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          2076년 외계 문명과의 조우 및 패배, 인류 최후 함대의 궤멸과 블랙홀 돌파 생존, 그리고 충무공함이 도달한 미지의 은하계 세력 판도를 정리했습니다.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {WORLD_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                  isActive
                    ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-[#0A1120] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: 2076 인류 멸망과 블랙홀 */}
      {activeTab === 'history' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="border border-slate-800/90 bg-[#0A1120] p-5">
              <p className="text-xs text-slate-400">멸망 연도</p>
              <p className="font-mono-num mt-2 text-2xl font-bold text-rose-300">
                2076년
              </p>
              <p className="mt-1 text-xs text-slate-400">
                정체불명 외계 문명과 조우 후 패배
              </p>
            </div>
            <div className="border border-slate-800/90 bg-[#0A1120] p-5">
              <p className="text-xs text-slate-400">인류 최후 저항 함대</p>
              <p className="font-mono-num mt-2 text-2xl font-bold text-slate-100">
                780척 <span className="text-sm font-normal text-slate-400">/</span> 41척
              </p>
              <p className="mt-1 text-xs text-slate-400">
                항공모함 780척 · 전함 41척 편성
              </p>
            </div>
            <div className="border border-slate-800/90 bg-[#0A1120] p-5">
              <p className="text-xs text-slate-400">유일한 생존함</p>
              <p className="font-display mt-2 text-2xl font-bold text-cyan-300">
                충무공함
              </p>
              <p className="mt-1 text-xs text-slate-400">
                시공간 응력 분산장으로 블랙홀 통과
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-100">
              연대기 및 블랙홀 생존 과정
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {TIMELINE_EVENTS.map((ev, index) => (
                <article
                  key={ev.id}
                  className="border border-slate-800/90 bg-[#0A1120] p-6"
                >
                  <div className="flex items-center justify-between text-xs text-cyan-400">
                    <span>{ev.era}</span>
                    <span className="font-mono-num text-slate-500">0{index + 1}</span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold text-slate-100">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {ev.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                    {ev.details.map((d) => (
                      <li key={d}>· {d}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 미지의 은하계 */}
      {activeTab === 'galaxy' && (
        <div className="space-y-8">
          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <h2 className="font-display text-lg font-bold text-slate-100">
              미지의 은하계 기본 환경
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 text-sm text-slate-300 sm:grid-cols-2 lg:grid-cols-3">
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <p className="font-semibold text-cyan-300">인류 미관측 영역</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  블랙홀 통과 후 도달한 은하계는 인류가 이전에 관측하거나 항해한 기록이 전혀 없는 미지의 공간이다.
                </p>
              </div>
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <p className="font-semibold text-cyan-300">종족 및 세력 공존</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  인간형 및 비인간형 외계 종족이 공존하며, 소수의 지적 문명과 다수의 중소 세력이 각기 다른 목적과 기술로 활동한다.
                </p>
              </div>
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <p className="font-semibold text-cyan-300">단일 패권 부재</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  특정 거대 문명이 하나의 항성계를 지배할 뿐, 은하 전체를 지배하는 단일 문명은 존재하지 않는다.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-100">
              은하계 3대 문명·영역 구조
            </h2>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {GALAXY_TIERS.map((tier, idx) => (
                <div
                  key={tier.id}
                  className="border border-slate-800/90 bg-[#0A1120] p-6"
                >
                  <p className="font-mono-num text-xs text-cyan-400">0{idx + 1}</p>
                  <h3 className="font-display mt-2 text-xl font-bold text-slate-100">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300">{tier.summary}</p>
                  <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-slate-400">
                    {tier.traits.map((trait) => (
                      <li key={trait}>· {trait}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: 크라투스 대제성 */}
      {activeTab === 'kratus' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="hud-frame border border-slate-800/90 bg-[#0A1120] p-6 lg:col-span-6">
              <p className="text-xs text-rose-300">은하계 최상위 군사 문명</p>
              <h2 className="font-display mt-1 text-2xl font-bold text-slate-50">
                {KRATUS_EMPIRE.name}
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex flex-col justify-between gap-1 border-b border-slate-800/70 pb-2.5 sm:flex-row">
                  <dt className="text-slate-400">종족</dt>
                  <dd className="font-medium text-slate-100">
                    {KRATUS_EMPIRE.species} ({KRATUS_EMPIRE.speciesAppearance})
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-1 border-b border-slate-800/70 pb-2.5 sm:flex-row">
                  <dt className="text-slate-400">통치자</dt>
                  <dd className="font-semibold text-cyan-200">{KRATUS_EMPIRE.ruler}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 border-b border-slate-800/70 pb-2.5 sm:flex-row">
                  <dt className="text-slate-400">지배 영역</dt>
                  <dd className="text-slate-100">{KRATUS_EMPIRE.territory}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 border-b border-slate-800/70 pb-2.5 sm:flex-row">
                  <dt className="text-slate-400">건립 배경</dt>
                  <dd className="text-slate-200">{KRATUS_EMPIRE.origin}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 pt-1 sm:flex-row">
                  <dt className="text-slate-400">군사 기술</dt>
                  <dd className="text-slate-200">{KRATUS_EMPIRE.militaryTech}</dd>
                </div>
              </dl>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              {KRATUS_EMPIRE.assets.map((asset) => (
                <div
                  key={asset.code}
                  className="border border-slate-800/90 bg-[#0A1120]"
                >
                  <TacticalImage
                    code={asset.code}
                    alt={asset.label}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="px-3 py-2 text-xs text-slate-300">
                    {asset.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <h3 className="font-display text-lg font-bold text-slate-100">
              충무공함 대비 전력 격차 및 장기 진행 단계
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {KRATUS_EMPIRE.powerGapStages.map((item) => (
                <div
                  key={item.stage}
                  className="border border-slate-800 bg-[#070C17] p-4"
                >
                  <p className="text-xs text-cyan-400">{item.stage}</p>
                  <p className="mt-1 text-sm font-bold text-slate-100">
                    {item.status}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: 조우 세력 및 대상 도감 */}
      {activeTab === 'encounters' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {['전체', '크라투스 대제성', '우주해적', '우주 생명체', '미확인 / 일반 조우'].map(
              (cat) => {
                const active = enemyFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setEnemyFilter(cat)}
                    className={`min-h-[36px] border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                        : 'border-slate-800 bg-[#0A1120] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                );
              },
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {filteredEnemies.map((enemy) => {
                const isSelected = activeEnemy.id === enemy.id;
                return (
                  <button
                    key={enemy.id}
                    type="button"
                    onClick={() => setSelectedEnemyId(enemy.id)}
                    className={`flex flex-col border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-cyan-400/70 bg-[#0F192E]'
                        : 'border-slate-800/90 bg-[#0A1120] hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xs text-cyan-400">{enemy.category}</span>
                    <span className="font-display mt-1 text-base font-bold text-slate-100">
                      {enemy.name}
                    </span>
                    <span className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {enemy.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hud-frame border border-slate-800/90 bg-[#0A1120] p-5 lg:col-span-5">
              <TacticalImage
                code={activeEnemy.imageCode}
                alt={activeEnemy.name}
                aspectClass="aspect-[4/3]"
                fallbackTitle={activeEnemy.name}
                fallbackSubtitle="개별 이미지 미배정 조우 대상"
              />
              <div className="mt-4">
                <p className="text-xs text-cyan-400">{activeEnemy.category}</p>
                <h3 className="font-display mt-1 text-xl font-bold text-slate-50">
                  {activeEnemy.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeEnemy.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-slate-800 pt-3 text-xs text-slate-400">
                  {activeEnemy.traits.map((trait) => (
                    <li key={trait}>· {trait}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
