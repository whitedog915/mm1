import { useEffect, useState } from 'react';
import { MECHA_LIFECYCLE_RULES, MECHA_LIST } from '../../data/loreData';
import { TacticalImage } from '../TacticalImage';

interface MechaPageProps {
  selectedItemId?: string;
  navNonce?: number;
}

export function MechaPage({ selectedItemId, navNonce }: MechaPageProps) {
  const [selectedId, setSelectedId] = useState<string>(MECHA_LIST[0].id);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  useEffect(() => {
    if (selectedItemId && MECHA_LIST.some((m) => m.id === selectedItemId)) {
      setSelectedId(selectedItemId);
    }
  }, [selectedItemId, navNonce]);

  const activeMecha =
    MECHA_LIST.find((m) => m.id === selectedId) || MECHA_LIST[0];

  const totalCount = MECHA_LIST.reduce((acc, m) => acc + m.initialCount, 0);

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800/90 pb-5">
        <p className="text-xs font-medium text-cyan-400">04 · 전술 기동 전력</p>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-slate-50 sm:text-3xl">
            충무공함 보유 메카 편제
          </h2>
          <p className="font-mono-num text-sm text-slate-300">
            초기 총합 <span className="font-bold text-cyan-300">{totalCount}기</span>
          </p>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          대형 무장으로 전략적 전투를 수행하는 충무공함과 달리, 메카는 기동성과 유연성을 바탕으로 정찰·매복·침투·추격·호위 등 전술적 전투를 담당합니다.
        </p>
      </div>

      {/* Mecha Roster Selector Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {MECHA_LIST.map((mecha) => {
          const isSelected = activeMecha.id === mecha.id;
          return (
            <button
              key={mecha.id}
              type="button"
              onClick={() => setSelectedId(mecha.id)}
              className={`group flex flex-col border text-left transition-colors ${
                isSelected
                  ? 'border-cyan-400/70 bg-[#0F192E]'
                  : 'border-slate-800/90 bg-[#0A1120] hover:border-slate-700'
              }`}
            >
              <TacticalImage
                code={mecha.imageCode}
                alt={`${mecha.name} (${mecha.type})`}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-slate-100 group-hover:text-cyan-200">
                    {mecha.name}
                  </h2>
                  <span className="font-mono-num text-sm font-semibold text-cyan-300">
                    {mecha.initialCount}기
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{mecha.type}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Mecha Detail Panel */}
      <section className="hud-frame grid grid-cols-1 gap-6 border border-slate-800/90 bg-[#0A1120] p-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <TacticalImage
            code={activeMecha.imageCode}
            alt={activeMecha.name}
            aspectClass="aspect-[4/3]"
          />
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs text-cyan-400">{activeMecha.type}</p>
            <div className="mt-1 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-slate-50">
                {activeMecha.name}
              </h2>
              <span className="font-mono-num text-base font-bold text-cyan-300">
                초기 보유 {activeMecha.initialCount}기
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-800 pt-4 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold text-slate-400">
                  주요 전술 역할
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-200">
                  {activeMecha.combatRoles.map((role) => (
                    <li key={role}>· {role}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-slate-400">
                  기체 운용 특성
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                  {activeMecha.notes.map((note) => (
                    <li key={note}>· {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 border border-slate-800 bg-[#070C17] p-4 text-xs text-slate-300">
            <span className="font-semibold text-slate-100">개별 전투력 표기 안내: </span>
            {activeMecha.individualPowerNote}
          </div>
        </div>
      </section>

      {/* Mecha Lifecycle & Damage Rules */}
      <section className="border border-slate-800/90 bg-[#0A1120] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-100">
              메카 손상 · 파괴 및 잔해 회수 규칙
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              단계를 선택해 메카 상태 변화에 따른 처리 기준을 확인하세요.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-5">
          {MECHA_LIFECYCLE_RULES.map((rule, idx) => {
            const isSelected = activeStageIdx === idx;
            return (
              <button
                key={rule.stage}
                type="button"
                onClick={() => setActiveStageIdx(idx)}
                className={`min-h-[44px] border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-[#070C17] text-slate-400 hover:text-slate-200'
                }`}
              >
                {rule.stage}
              </button>
            );
          })}
        </div>

        <div className="mt-4 border border-slate-800 bg-[#070C17] p-4 text-sm text-slate-200">
          <p className="font-semibold text-cyan-300">
            {MECHA_LIFECYCLE_RULES[activeStageIdx].stage}
          </p>
          <p className="mt-1.5 leading-relaxed text-slate-300">
            {MECHA_LIFECYCLE_RULES[activeStageIdx].summary}
          </p>
        </div>
      </section>
    </div>
  );
}
