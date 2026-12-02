import { useEffect, useState } from 'react';
import { SHIP_FACILITIES, SHIP_SPEC } from '../../data/loreData';
import { TacticalImage } from '../TacticalImage';

interface ShipPageProps {
  initialSubTab?: string;
  selectedItemId?: string;
  navNonce?: number;
}

type ShipTab = 'specs' | 'facilities' | 'armament';

export function ShipPage({ initialSubTab, selectedItemId, navNonce }: ShipPageProps) {
  const [activeTab, setActiveTab] = useState<ShipTab>('specs');
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>(
    SHIP_FACILITIES[0].id,
  );

  useEffect(() => {
    if (
      initialSubTab === 'specs' ||
      initialSubTab === 'facilities' ||
      initialSubTab === 'armament'
    ) {
      setActiveTab(initialSubTab);
    }
    if (selectedItemId && SHIP_FACILITIES.some((f) => f.id === selectedItemId)) {
      setSelectedFacilityId(selectedItemId);
    }
  }, [initialSubTab, selectedItemId, navNonce]);

  const activeFacility =
    SHIP_FACILITIES.find((f) => f.id === selectedFacilityId) || SHIP_FACILITIES[0];

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800/90 pb-5">
        <p className="text-xs font-medium text-cyan-400">03 · 기함 데이터베이스</p>
        <h2 className="font-display mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
          {SHIP_SPEC.name} ({SHIP_SPEC.shipClass})
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          2076년 인류 최후의 저항 함대(항공모함 780척, 전함 41척)에서 유일하게 살아남아 미지의 은하계에 도달한 인류 최후의 거점 함선입니다.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: 'specs' as const, label: '기본 제원 및 초기 상태' },
            { id: 'facilities' as const, label: '내부 시설 및 구획' },
            { id: 'armament' as const, label: '무장 · 역할 및 피해 규칙' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                activeTab === tab.id
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                  : 'border-slate-800 bg-[#0A1120] text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'specs' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="hud-frame border border-slate-800/90 bg-[#0A1120] lg:col-span-6">
              <TacticalImage
                code={SHIP_SPEC.imageCode}
                alt="충무공함 전경"
                aspectClass="aspect-[16/10]"
              />
              <div className="p-5">
                <h2 className="font-display text-lg font-bold text-slate-100">
                  함선 핵심 역할 (5대 기능)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  충무공함은 단순한 전투함이 아니라 인류 재건을 지탱하는 종합 플랫폼으로 기능합니다.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                  {SHIP_SPEC.roles.map((role) => (
                    <div
                      key={role}
                      className="border border-slate-800 bg-[#070C17] px-3 py-2 text-slate-200"
                    >
                      {role}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border border-slate-800/90 bg-[#0A1120] p-6 lg:col-span-6">
              <h2 className="font-display text-lg font-bold text-slate-100">
                확정 기본 제원 및 초기 상태
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                  <dt className="text-slate-400">함명 / 함급</dt>
                  <dd className="font-semibold text-slate-100">
                    {SHIP_SPEC.name} · {SHIP_SPEC.shipClass}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                  <dt className="text-slate-400">승무원 정원 / 시작 생존자</dt>
                  <dd className="font-mono-num font-semibold text-slate-100">
                    {SHIP_SPEC.crewCapacity} / {SHIP_SPEC.initialSurvivors}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                  <dt className="text-slate-400">초기 선체 상태</dt>
                  <dd className="font-mono-num font-semibold text-amber-300">
                    {SHIP_SPEC.initialHull}% (블랙홀 돌파 피해)
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                  <dt className="text-slate-400">초기 기술력</dt>
                  <dd className="font-mono-num font-semibold text-cyan-300">
                    {SHIP_SPEC.initialTech}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                  <dt className="text-slate-400">초기 보유 자원</dt>
                  <dd className="font-mono-num font-semibold text-slate-100">
                    크리스탈 1,000 · 가스 2,000
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                  <dt className="text-slate-400">초기 보유 메카</dt>
                  <dd className="font-mono-num font-semibold text-slate-100">
                    총합 18기 (백호17 5 · 까치11 10 · 현무9 3)
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-1">
                  <dt className="text-slate-400">탑재 특수 설비</dt>
                  <dd className="font-semibold text-cyan-200">
                    {SHIP_SPEC.specialEquipment}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-slate-800 pt-4">
                <h3 className="text-xs font-semibold text-slate-400">
                  설정상 미확정 제원 안내
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-400">
                  {SHIP_SPEC.unconfirmedSpecs.map((item) => (
                    <li key={item.label}>
                      · <span className="text-slate-300">{item.label}</span>: {item.value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'facilities' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-5">
            {SHIP_FACILITIES.map((fac) => {
              const isSelected = activeFacility.id === fac.id;
              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setSelectedFacilityId(fac.id)}
                  className={`w-full border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-cyan-400/70 bg-[#0F192E]'
                      : 'border-slate-800/90 bg-[#0A1120] hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-slate-100">
                      {fac.name}
                    </span>
                    <span className="text-xs text-cyan-400">
                      {fac.imageCode ? '시각 자료 보유' : '텍스트 기록'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{fac.role}</p>
                </button>
              );
            })}
          </div>

          <div className="hud-frame border border-slate-800/90 bg-[#0A1120] p-6 lg:col-span-7">
            <TacticalImage
              code={activeFacility.imageCode}
              alt={activeFacility.name}
              aspectClass="aspect-[16/9]"
              fallbackTitle={activeFacility.name}
              fallbackSubtitle="별도 배경 이미지가 등록되지 않은 함내 설비"
            />
            <h2 className="font-display mt-5 text-xl font-bold text-slate-50">
              {activeFacility.name}
            </h2>
            <p className="mt-1 text-sm text-cyan-300">{activeFacility.role}</p>
            <ul className="mt-4 space-y-2 border-t border-slate-800 pt-4 text-sm leading-relaxed text-slate-300">
              {activeFacility.details.map((detail) => (
                <li key={detail}>· {detail}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'armament' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <h2 className="font-display text-lg font-bold text-slate-100">
              주요 무장 및 전략적 전투 운용
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {SHIP_SPEC.combatRole}
            </p>
            <div className="mt-5 space-y-3 border-t border-slate-800 pt-4 text-sm">
              <div>
                <p className="font-semibold text-cyan-300">무장 체계 현황</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  대형 무장 및 방어력을 탑재하고 있으나, 개별 무기 명칭·구경·탑재 문수는 설정상 미확정 상태입니다.
                </p>
              </div>
              <div>
                <p className="font-semibold text-cyan-300">무장 개량 및 교체</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  제조 행동 및 함선 관리를 통해 무기·장비 제작, 무장 교체, 업그레이드가 가능합니다. 에너지 무기는 가스를 소모합니다.
                </p>
              </div>
            </div>
          </div>

          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <h2 className="font-display text-lg font-bold text-slate-100">
              선체 상태 및 피해·복구 규칙
            </h2>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>초기 선체 보존율</span>
                <span className="font-mono-num font-semibold text-amber-300">
                  70% / 100%
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full bg-slate-900">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-amber-400"
                  style={{ width: '70%' }}
                />
              </div>
            </div>
            <ul className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-sm text-slate-300">
              {SHIP_SPEC.hullRules.map((rule) => (
                <li key={rule}>· {rule}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
