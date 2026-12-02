import { ArrowRight, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { MECHA_LIST, SHIP_SPEC, WORK_META } from '../../data/loreData';
import { PageId } from '../../types/lore';
import { TacticalImage } from '../TacticalImage';

interface MainPageProps {
  onNavigate: (page: PageId, subTab?: string, itemId?: string) => void;
}

const DIRECTORY_ENTRIES: {
  pageId: PageId;
  index: string;
  title: string;
  meta: string;
  description: string;
}[] = [
  {
    pageId: 'world',
    index: '01',
    title: '세계관 아카이브',
    meta: '2076년 인류 멸망 · 미지의 은하계 · 크라투스 대제성',
    description:
      '지구 문명 멸망과 인류 최후 함대 821척의 결전, 블랙홀 돌파 과정, 그리고 미지의 은하계 문명과 적대 세력을 열람합니다.',
  },
  {
    pageId: 'ship',
    index: '02',
    title: '충무공함 데이터베이스',
    meta: '충무공급 우주전함 · 승무원 약 1,500명 · 5개 주요 구획',
    description:
      '유일한 생존함 충무공함의 기본 제원, 시공간 응력 분산장, 내부 시설 구조, 선체 상태 및 전략적 역할을 확인합니다.',
  },
  {
    pageId: 'mecha',
    index: '03',
    title: '메카 편제 도감',
    meta: '백호17 (5기) · 까치11 (10기) · 현무9 (3기)',
    description:
      '초기 보유 기체 18기의 기종별 전술 역할, 무장 개량 가능성, 피해·작동 불능·잔해 회수 규칙을 안내합니다.',
  },
  {
    pageId: 'characters',
    index: '04',
    title: '주요 인물 기록',
    meta: '중앙 AI 누리 · 지휘부 4인 · 칼라데스 엑스 마키나',
    description:
      '누리, 백태성, 김원, 서하린, 차민서의 외형·성격·담당 업무와 공식 감정별 초상화 아카이브를 제공합니다.',
  },
  {
    pageId: 'systems',
    index: '05',
    title: '게임 시스템 가이드',
    meta: '자원 2종 · 6대 행동 · 조우 및 전투 · 기술 연구',
    description:
      '크리스탈·가스 자원 구조, 총전투력 판정, 탐색에서 성장까지 이어지는 진행 구조 및 절대 규칙을 정리했습니다.',
  },
];

export function MainPage({ onNavigate }: MainPageProps) {
  const [statusViewMode, setStatusViewMode] = useState<'visual' | 'terminal'>('visual');

  return (
    <div className="space-y-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="hud-frame flex flex-col justify-between border border-slate-800/90 bg-[#0A1120] p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              {WORK_META.genres.join(' · ')}
            </p>
            <h1 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {WORK_META.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {WORK_META.synopsis}
            </p>
            <p className="mt-4 text-xs text-slate-400">
              서술 시점: {WORK_META.perspective} · 최종 결정권: 지휘관(&#123;&#123;user&#125;&#125;)
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('world')}
              className="inline-flex min-h-[44px] items-center gap-2 bg-cyan-500 px-5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap"
            >
              <span>세계관 열람</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ship')}
              className="inline-flex min-h-[44px] items-center gap-2 border border-slate-700 bg-slate-900/70 px-5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-cyan-500/60 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap"
            >
              <span>충무공함 제원 보기</span>
            </button>
          </div>
        </div>

        <div className="hud-frame flex flex-col border border-slate-800/90 bg-[#0A1120] lg:col-span-5">
          <TacticalImage
            code={SHIP_SPEC.imageCode}
            alt="충무공급 우주전함 충무공함 외관"
            aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto min-h-[260px]"
            fallbackTitle="충무공함"
            fallbackSubtitle="인류 최후의 생존 우주전함"
          />
          <div className="border-t border-slate-800/80 px-5 py-3.5 text-xs text-slate-400">
            <span className="font-semibold text-slate-200">충무공함</span>
            <span className="mx-2 text-slate-600">·</span>
            <span>충무공급 우주전함</span>
            <span className="mx-2 text-slate-600">·</span>
            <span>시공간 응력 분산장 탑재</span>
          </div>
        </div>
      </section>

      {/* 4-Column Core Summary Strip */}
      <section aria-label="충무공함 초기 핵심 요약">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-slate-800/90 bg-[#0A1120] p-5">
            <p className="text-xs text-slate-400">초기 선체 상태</p>
            <p className="font-mono-num mt-2 text-2xl font-bold text-amber-300">
              {SHIP_SPEC.initialHull}%
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              블랙홀 돌파 피해 · 0% 시 파괴
            </p>
          </div>

          <div className="border border-slate-800/90 bg-[#0A1120] p-5">
            <p className="text-xs text-slate-400">초기 기술력</p>
            <p className="font-mono-num mt-2 text-2xl font-bold text-cyan-300">
              {SHIP_SPEC.initialTech}
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              전투력과 별도 관리 · 연구 해금 필수
            </p>
          </div>

          <div className="border border-slate-800/90 bg-[#0A1120] p-5">
            <p className="text-xs text-slate-400">초기 보유 자원 (2종 제한)</p>
            <p className="font-mono-num mt-2 text-2xl font-bold text-slate-100">
              1,000 <span className="text-sm font-normal text-slate-400">/</span> 2,000
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              크리스탈 1,000 · 가스 2,000
            </p>
          </div>

          <div className="border border-slate-800/90 bg-[#0A1120] p-5">
            <p className="text-xs text-slate-400">생존자 및 메카 편제</p>
            <p className="font-mono-num mt-2 text-2xl font-bold text-slate-100">
              1,500명 <span className="text-sm font-normal text-slate-400">/</span> 18기
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              백호17(5) · 까치11(10) · 현무9(3)
            </p>
          </div>
        </div>
      </section>

      {/* Main Database Directory */}
      <section aria-labelledby="directory-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-3">
          <div>
            <h2 id="directory-heading" className="font-display text-xl font-bold text-slate-100 sm:text-2xl">
              공식 데이터베이스 색인
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              각 항목을 선택해 상세 설정과 공식 데이터를 열람할 수 있습니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DIRECTORY_ENTRIES.map((entry) => (
            <button
              key={entry.pageId}
              type="button"
              onClick={() => onNavigate(entry.pageId)}
              className="group flex flex-col justify-between border border-slate-800/90 bg-[#0A1120] p-6 text-left transition-colors duration-150 hover:border-cyan-500/50 hover:bg-[#0D1629] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-xs font-semibold text-cyan-400">
                    {entry.index}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-slate-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display mt-3 text-lg font-bold text-slate-100 group-hover:text-cyan-200">
                  {entry.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{entry.meta}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {entry.description}
                </p>
              </div>
              <div className="mt-5 text-xs font-semibold text-cyan-300">
                항목 열기
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Official HUD & Initial Status Preview */}
      <section aria-labelledby="hud-preview-heading" className="border border-slate-800/90 bg-[#0A1120] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 id="hud-preview-heading" className="font-display text-lg font-bold text-slate-100 sm:text-xl">
              충무공함 초기 상태창 및 HUD 규격
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              상단 HUD, 중앙 AI 누리 알림 규격, 초기 상태창 수치를 공식 원문 그대로 확인할 수 있습니다.
            </p>
          </div>
          <div className="inline-flex border border-slate-800 bg-[#060A13] p-1">
            <button
              type="button"
              onClick={() => setStatusViewMode('visual')}
              className={`min-h-[36px] px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusViewMode === 'visual'
                  ? 'bg-cyan-500/20 text-cyan-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              요약 패널 보기
            </button>
            <button
              type="button"
              onClick={() => setStatusViewMode('terminal')}
              className={`min-h-[36px] px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusViewMode === 'terminal'
                  ? 'bg-cyan-500/20 text-cyan-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              공식 상태창 원문
            </button>
          </div>
        </div>

        {statusViewMode === 'visual' ? (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <p className="text-xs text-slate-400">최상단 HUD 출력 형식</p>
                <p className="font-mono-num mt-1.5 text-sm font-semibold text-cyan-300">
                  {WORK_META.hudFormat}
                </p>
              </div>
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <p className="text-xs text-slate-400">시스템 및 특수 사건 알림 제목</p>
                <div className="mt-2 space-y-1.5 text-sm">
                  <p className="font-semibold text-cyan-200">
                    {WORK_META.systemAlertTitle}
                    <span className="ml-2 text-xs font-normal text-slate-400">
                      연구 완료 · 기술 해금 · 진화 · 시설 완공 · 중요 사건
                    </span>
                  </p>
                  <p className="font-semibold text-amber-300">
                    {WORK_META.specialAlertTitle}
                    <span className="ml-2 text-xs font-normal text-slate-400">
                      특수 사건 발생 시 출력
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <p className="text-xs font-semibold text-cyan-300">[함선 &amp; 자원]</p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-400">선체 상태</dt>
                    <dd className="font-mono-num font-semibold text-slate-100">70%</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">기술력</dt>
                    <dd className="font-mono-num font-semibold text-slate-100">100</dd>
                  </div>
                  <div className="flex justify-between border-t border-slate-800/80 pt-2">
                    <dt className="text-slate-400">크리스탈</dt>
                    <dd className="font-mono-num font-semibold text-cyan-300">1,000</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">가스</dt>
                    <dd className="font-mono-num font-semibold text-blue-300">2,000</dd>
                  </div>
                </dl>
              </div>

              <div className="border border-slate-800 bg-[#070C17] p-4">
                <p className="text-xs font-semibold text-cyan-300">[보유 메카 · 총합 18기]</p>
                <dl className="mt-3 space-y-2 text-sm">
                  {MECHA_LIST.map((m) => (
                    <div key={m.id} className="flex justify-between">
                      <dt className="text-slate-400">
                        {m.name} ({m.type})
                      </dt>
                      <dd className="font-mono-num font-semibold text-slate-100">
                        {m.initialCount}기
                      </dd>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-slate-800/80 pt-2">
                    <dt className="text-slate-300">인물관계 / 최근 상황</dt>
                    <dd className="text-xs text-slate-400">사건 발생 시 갱신</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        ) : (
          <pre className="font-mono-num mt-6 overflow-x-auto border border-slate-800 bg-[#060A13] p-5 text-xs leading-relaxed text-cyan-200 sm:text-sm">
            {WORK_META.initialStatusText}
          </pre>
        )}
      </section>
    </div>
  );
}
