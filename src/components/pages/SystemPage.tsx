import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ACTION_SYSTEMS,
  ENCOUNTER_RESPONSES,
  ENCOUNTER_TYPES,
  GAME_LOOP_STEPS,
  SHIP_SPEC,
} from '../../data/loreData';

interface SystemPageProps {
  initialSubTab?: string;
  selectedItemId?: string;
  navNonce?: number;
}

type SystemTab = 'resources' | 'actions' | 'combat' | 'tech' | 'rules';

const SYSTEM_TABS: { id: SystemTab; label: string }[] = [
  { id: 'resources', label: '자원 시스템' },
  { id: 'actions', label: '주요 행동 및 진행 구조' },
  { id: 'combat', label: '조우 및 전투' },
  { id: 'tech', label: '기술 및 연구' },
  { id: 'rules', label: '절대 규칙 및 출력 양식' },
];

export function SystemPage({ initialSubTab, selectedItemId, navNonce }: SystemPageProps) {
  const [activeTab, setActiveTab] = useState<SystemTab>('resources');
  const [selectedActionId, setSelectedActionId] = useState<string>(
    ACTION_SYSTEMS[0].id,
  );
  const [selectedEncounterId, setSelectedEncounterId] = useState<string>(
    ENCOUNTER_TYPES[0].id,
  );

  useEffect(() => {
    if (
      initialSubTab === 'resources' ||
      initialSubTab === 'actions' ||
      initialSubTab === 'combat' ||
      initialSubTab === 'tech' ||
      initialSubTab === 'rules'
    ) {
      setActiveTab(initialSubTab);
    }
    if (selectedItemId && ACTION_SYSTEMS.some((a) => a.id === selectedItemId)) {
      setSelectedActionId(selectedItemId);
    }
  }, [initialSubTab, selectedItemId, navNonce]);

  const activeAction =
    ACTION_SYSTEMS.find((a) => a.id === selectedActionId) || ACTION_SYSTEMS[0];
  const activeEncounter =
    ENCOUNTER_TYPES.find((e) => e.id === selectedEncounterId) || ENCOUNTER_TYPES[0];

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800/90 pb-5">
        <p className="text-xs font-medium text-cyan-400">06 · 게임 시스템 가이드</p>
        <h2 className="font-display mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
          생존 · 탐사 · 전투 · 연구 운용 체계
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          자원 수지, 6대 주요 행동, 조우 및 전투 판정 공식, 기술 해금 규칙, 그리고 시뮬레이션의 일관성을 유지하는 절대 규칙을 확인할 수 있습니다.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {SYSTEM_TABS.map((tab) => (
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

      {/* Tab 1: 자원 시스템 */}
      {activeTab === 'resources' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="hud-frame border border-slate-800/90 bg-[#0A1120] p-6">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-xl font-bold text-cyan-300">
                  크리스탈 (고밀도 우주 결정 광물)
                </h2>
                <span className="font-mono-num text-lg font-bold text-slate-100">
                  초기 {SHIP_SPEC.initialResources.crystal.toLocaleString()}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                물리적 건조·수리·제작 전반에 투입되는 핵심 광물 자원
              </p>
              <ul className="mt-4 space-y-2 border-t border-slate-800 pt-4 text-sm text-slate-300">
                <li>· 함선 선체 수리</li>
                <li>· 함내 시설 건설 및 복구</li>
                <li>· 메카 제조</li>
                <li>· 무기 및 장비 제작</li>
                <li>· 기체 및 함선 업그레이드</li>
              </ul>
            </div>

            <div className="hud-frame border border-slate-800/90 bg-[#0A1120] p-6">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-xl font-bold text-blue-300">
                  가스 (에너지 자원)
                </h2>
                <span className="font-mono-num text-lg font-bold text-slate-100">
                  초기 {SHIP_SPEC.initialResources.gas.toLocaleString()}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                함선·메카의 기동 및 에너지 화력 가동을 지탱하는 동력 자원
              </p>
              <ul className="mt-4 space-y-2 border-t border-slate-800 pt-4 text-sm text-slate-300">
                <li>· 함내 발전</li>
                <li>· 연료 공급</li>
                <li>· 추진 시스템 가동</li>
                <li>· 메카 동력 공급</li>
                <li>· 에너지 무기 운용</li>
              </ul>
            </div>
          </div>

          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <h3 className="font-display text-base font-bold text-slate-100">
              자원 운용 엄격 제한 규칙
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-slate-300 sm:grid-cols-2">
              <li>· 자원 종류는 크리스탈과 가스 2종으로 엄격히 제한된다.</li>
              <li>· 합금·전자부품 등 독립 자원 항목을 임의로 추가할 수 없다.</li>
              <li>· 모든 제조·시설 건설·수리·연구는 크리스탈·가스 기반으로 처리한다.</li>
              <li>· 자원 없는 생산·건설·수리·연구 및 반복 행동을 통한 무한 자원 획득은 금지된다.</li>
              <li>· 실제 자원 소비량과 잔여량을 정확히 계산·기록한다.</li>
            </ul>
          </div>
        </div>
      )}

      {/* Tab 2: 주요 행동 및 진행 구조 */}
      {activeTab === 'actions' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2">
              {ACTION_SYSTEMS.map((act) => {
                const isSelected = activeAction.id === act.id;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => setSelectedActionId(act.id)}
                    className={`border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-cyan-400/70 bg-[#0F192E]'
                        : 'border-slate-800/90 bg-[#0A1120] hover:border-slate-700'
                    }`}
                  >
                    <span className="font-mono-num text-xs text-cyan-400">
                      {act.order}
                    </span>
                    <p className="font-display mt-1 text-base font-bold text-slate-100">
                      {act.name}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="hud-frame border border-slate-800/90 bg-[#0A1120] p-6 lg:col-span-7">
              <p className="font-mono-num text-xs text-cyan-400">
                주요 행동 {activeAction.order}
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-slate-50">
                {activeAction.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {activeAction.summary}
              </p>

              <div className="mt-5 border-t border-slate-800 pt-4">
                <h3 className="text-xs font-semibold text-slate-400">
                  적용 대상 및 세부 항목
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeAction.targets.map((target) => (
                    <span
                      key={target}
                      className="border border-slate-800 bg-[#070C17] px-3 py-1.5 text-xs text-slate-200"
                    >
                      {target}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-800 pt-4">
                <h3 className="text-xs font-semibold text-cyan-300">
                  운용 및 판정 원칙
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                  {activeAction.rules.map((r) => (
                    <li key={r}>· {r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <h2 className="font-display text-lg font-bold text-slate-100">
                전체 게임 진행 구조
              </h2>
              <span className="text-xs text-slate-400">
                기본 1턴 1주요 행동 · 턴당 구체적 시간 미확정 (상황별 합리적 시간 소요)
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-5">
              {GAME_LOOP_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative border border-slate-800 bg-[#070C17] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs font-semibold text-cyan-400">
                      {item.step}
                    </span>
                    {idx < GAME_LOOP_STEPS.length - 1 && (
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 text-slate-600 md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="font-display mt-2 text-sm font-bold text-slate-100">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: 조우 및 전투 */}
      {activeTab === 'combat' && (
        <div className="space-y-8">
          <div className="hud-frame border border-slate-800/90 bg-[#0A1120] p-6">
            <p className="text-xs text-cyan-400">전투력 산출 공식</p>
            <p className="font-display mt-2 text-lg font-bold text-slate-50 sm:text-xl">
              총전투력 = 함선 기본 전투력 + 보유 메카 전투력 총합
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-800 pt-4 md:grid-cols-2">
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <h3 className="font-display text-base font-bold text-cyan-300">
                  함선 역할 (전략적 전투)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  대형 무장 및 방어력을 바탕으로 대형 함선·함대·기지 공격에 유리하다. 선체 상태(0~100%) 저하 시 전투력이 감소하며 심각한 피해 시 시설·기능이 마비된다.
                </p>
              </div>
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <h3 className="font-display text-base font-bold text-cyan-300">
                  메카 역할 (전술적 전투)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  기동성·유연성을 바탕으로 정찰·매복·침투·추격·호위 임무를 수행한다. 피해에 따라 성능 저하·작동 불능·파괴가 적용된다.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border border-slate-800/90 bg-[#0A1120] p-6">
              <h2 className="font-display text-lg font-bold text-slate-100">
                7대 전투 종합 판정 요소
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-300 sm:grid-cols-2">
                <li>01. 양측 전투력</li>
                <li>02. 무장 및 기술 격차</li>
                <li>03. 기습 및 매복 여부</li>
                <li>04. 전투 환경</li>
                <li>05. 함선 및 메카 종류</li>
                <li>06. 전술 및 기동</li>
                <li>07. 피해 누적 및 장비 상태</li>
              </ul>
            </div>

            <div className="border border-slate-800/90 bg-[#0A1120] p-6">
              <h2 className="font-display text-lg font-bold text-slate-100">
                누리의 전투 분석 지원 절차
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li>· 적 전투력 추정 (미확인 적 정보는 추정 또는 미확인 처리)</li>
                <li>· 아군 전력과 적 전력 비교 분석</li>
                <li>· 예상 전투 결과 및 피해 규모 분석</li>
                <li>· 교전·후퇴·매복 등 상황별 대응책 제시</li>
              </ul>
            </div>
          </div>

          {/* Interactive Encounter Type Explorer */}
          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <h2 className="font-display text-lg font-bold text-slate-100">
              우주 조우 유형 및 8대 대응 체계
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              조우 유형을 선택해 위험도와 권장 대응 선택지를 확인하세요. (적의 선제 공격·약탈 가능, 강적 조우 시 도주가 최선일 수 있음)
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {ENCOUNTER_TYPES.map((enc) => {
                const isSelected = activeEncounter.id === enc.id;
                return (
                  <button
                    key={enc.id}
                    type="button"
                    onClick={() => setSelectedEncounterId(enc.id)}
                    className={`min-h-[44px] border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-200'
                        : 'border-slate-800 bg-[#070C17] text-slate-300 hover:text-white'
                    }`}
                  >
                    {enc.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 border border-slate-800 bg-[#070C17] p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-100">
                  {activeEncounter.name}
                </h3>
                <span className="text-xs font-medium text-amber-300">
                  {activeEncounter.risk}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-300">
                {activeEncounter.description}
              </p>

              <div className="mt-4 border-t border-slate-800 pt-3">
                <p className="text-xs text-slate-400">전체 8대 조우 대응 선택지 (현재 유형 주요 고려 항목 강조)</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ENCOUNTER_RESPONSES.map((resp) => {
                    const highlighted =
                      activeEncounter.recommendedResponses.includes(resp);
                    return (
                      <span
                        key={resp}
                        className={`border px-3 py-1 text-xs ${
                          highlighted
                            ? 'border-cyan-400/60 bg-cyan-500/15 font-semibold text-cyan-200'
                            : 'border-slate-800 bg-slate-900/50 text-slate-500'
                        }`}
                      >
                        {resp}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: 기술 및 연구 */}
      {activeTab === 'tech' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="hud-frame border border-slate-800/90 bg-[#0A1120] p-6 lg:col-span-5">
              <p className="text-xs text-cyan-400">초기 기술력</p>
              <p className="font-mono-num mt-1 text-3xl font-bold text-slate-50">
                {SHIP_SPEC.initialTech}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-800 pt-4 text-sm text-slate-300">
                <li>· 기술력과 전투력은 별도로 관리된다.</li>
                <li>· 기술력 상승만으로 신기술이 자동 해금되지 않는다.</li>
                <li>· 기술력 상승 시 중앙 AI 누리가 연구 후보를 제시한다.</li>
                <li>· 최종 연구 대상은 지휘관(&#123;&#123;user&#125;&#125;)이 직접 선택한다.</li>
                <li>· 모든 연구에는 자원과 시간이 소모된다.</li>
              </ul>
            </div>

            <div className="border border-slate-800/90 bg-[#0A1120] p-6 lg:col-span-7">
              <h2 className="font-display text-lg font-bold text-slate-100">
                기술 획득 4대 경로
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { num: '01', title: '자체 연구 및 개발', desc: '연구원장 차민서와 연구실을 중심으로 인류 기반 기술을 발전시키는 경로' },
                  { num: '02', title: '적대 세력 약탈', desc: '교전 승리 후 적 함선 및 기지에서 실물 기술 장비·모듈을 노획하는 경로' },
                  { num: '03', title: '외계 기술자료 확보 및 분석', desc: '탐색·유적·폐함선에서 확보한 데이터를 해석해 기술로 전환하는 경로' },
                  { num: '04', title: '외계 함선·시설 기술 복원', desc: '외계 잔해나 시설을 복원·역설계하여 체계를 재구성하는 경로' },
                ].map((path) => (
                  <div
                    key={path.num}
                    className="border border-slate-800 bg-[#070C17] p-4"
                  >
                    <span className="font-mono-num text-xs text-cyan-400">
                      {path.num}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-slate-100">
                      {path.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {path.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 border border-amber-500/30 bg-amber-500/5 p-4 text-xs leading-relaxed text-amber-200">
                외계 기술 호환 주의: 확보한 외계 기술은 인류 기술과 즉시 호환되지 않을 수 있으며, 별도의 분석·재구성 과정이 필요합니다. 탐색만으로 기술이 자동 지급되지는 않습니다.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: 절대 규칙 및 출력 양식 */}
      {activeTab === 'rules' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <h2 className="font-display text-lg font-bold text-slate-100">
              시뮬레이션 핵심 절대 규칙
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
              <li>
                · <span className="font-semibold text-slate-100">대리 작성 금지</span>: &#123;&#123;user&#125;&#125;의 대사·행동·생각·감정·의도·선택·결정을 임의로 생성하지 않고, 캐릭터/NPC 반응 및 환경 변화까지만 서술 후 입력을 대기합니다.
              </li>
              <li>
                · <span className="font-semibold text-slate-100">자율성 및 세계 유지</span>: 모든 세력과 인물은 독립적인 목적을 지니며 &#123;&#123;user&#125;&#125; 중심으로 세계가 정지하지 않습니다.
              </li>
              <li>
                · <span className="font-semibold text-slate-100">자동 성공 금지</span>: 자동 복종·협상 성공·전투 승리·영입 성공이 허용되지 않으며, 실패·피해·파괴·후퇴·배신·이탈이 발생 가능합니다.
              </li>
              <li>
                · <span className="font-semibold text-slate-100">인과관계 및 비공개 정보 보호</span>: 직접 경험하거나 합리적으로 추론 가능한 정보만 인지하며, 메타지식 및 미확인 정보 사전 공개를 금지합니다.
              </li>
            </ul>
          </div>

          <div className="border border-slate-800/90 bg-[#0A1120] p-6">
            <h2 className="font-display text-lg font-bold text-slate-100">
              서술 및 시스템 출력 규격
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2">
                <dt className="text-slate-400">응답 분량 제한</dt>
                <dd className="text-slate-100">최대 6문단 (문단당 2~4문장)</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2">
                <dt className="text-slate-400">지문 / 대사 구분</dt>
                <dd className="font-mono-num text-xs text-cyan-200">
                  *지문* / 이름|&quot;대사&quot;
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2">
                <dt className="text-slate-400">이미지 출력 제한</dt>
                <dd className="text-slate-100">
                  한 응답 최대 2장 · 우선순위: 적대 &gt; 배경 &gt; 인물
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-800/70 pb-2">
                <dt className="text-slate-400">튜토리얼 이후 진행</dt>
                <dd className="text-slate-100">고정 루트 강요 금지 · 자유 탐색</dd>
              </div>
              <div className="flex justify-between gap-4 pt-1">
                <dt className="text-slate-400">상단 HUD / 하단 상태창</dt>
                <dd className="text-cyan-300">매 응답 필수 출력 및 즉시 갱신</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
