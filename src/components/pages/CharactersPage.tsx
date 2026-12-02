import { useEffect, useState } from 'react';
import { CHARACTERS } from '../../data/loreData';
import { TacticalImage } from '../TacticalImage';

interface CharactersPageProps {
  selectedItemId?: string;
  navNonce?: number;
}

export function CharactersPage({ selectedItemId, navNonce }: CharactersPageProps) {
  const [selectedCharId, setSelectedCharId] = useState<string>(CHARACTERS[0].id);
  const [selectedExpCode, setSelectedExpCode] = useState<string>(
    CHARACTERS[0].expressions[0].code,
  );

  useEffect(() => {
    if (selectedItemId && CHARACTERS.some((c) => c.id === selectedItemId)) {
      const target = CHARACTERS.find((c) => c.id === selectedItemId)!;
      setSelectedCharId(target.id);
      setSelectedExpCode(target.expressions[0].code);
    }
  }, [selectedItemId, navNonce]);

  const activeChar =
    CHARACTERS.find((c) => c.id === selectedCharId) || CHARACTERS[0];

  const handleSelectCharacter = (charId: string) => {
    const next = CHARACTERS.find((c) => c.id === charId);
    if (!next) return;
    setSelectedCharId(next.id);
    setSelectedExpCode(next.expressions[0].code);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800/90 pb-5">
        <p className="text-xs font-medium text-cyan-400">05 · 인물 데이터베이스</p>
        <h2 className="font-display mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
          충무공함 주요 승무원 및 핵심 인물
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          각 인물은 고유한 성격, 직책, 행동 원칙을 지니고 자율적으로 판단하며 승무원 간 의견 충돌과 독자적 판단이 발생할 수 있습니다. 인물을 선택하면 등록된 감정별 공식 초상화를 전환해 열람할 수 있습니다.
        </p>
      </div>

      {/* Character Roster Selector */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {CHARACTERS.map((char) => {
          const isSelected = activeChar.id === char.id;
          return (
            <button
              key={char.id}
              type="button"
              onClick={() => handleSelectCharacter(char.id)}
              className={`flex flex-col border text-left transition-colors ${
                isSelected
                  ? 'border-cyan-400/70 bg-[#0F192E]'
                  : 'border-slate-800/90 bg-[#0A1120] hover:border-slate-700'
              }`}
            >
              <TacticalImage
                code={char.primaryImageCode}
                alt={char.name}
                aspectClass="aspect-square"
                objectPosition="object-top"
              />
              <div className="p-3">
                <p className="font-display truncate text-sm font-bold text-slate-100">
                  {char.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {char.role}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Character Dossier */}
      <section className="hud-frame grid grid-cols-1 gap-6 border border-slate-800/90 bg-[#0A1120] p-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <TacticalImage
            code={selectedExpCode}
            alt={`${activeChar.name} 초상화`}
            aspectClass="aspect-[4/5]"
            objectPosition="object-top"
          />

          <div>
            <p className="mb-2 text-xs font-medium text-slate-400">
              표정 / 상태 아카이브 전환
            </p>
            <div className="flex flex-wrap gap-1.5">
              {activeChar.expressions.map((exp) => {
                const isExpActive = selectedExpCode === exp.code;
                return (
                  <button
                    key={exp.code}
                    type="button"
                    onClick={() => setSelectedExpCode(exp.code)}
                    className={`min-h-[36px] border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isExpActive
                        ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-200'
                        : 'border-slate-800 bg-[#070C17] text-slate-300 hover:text-white'
                    }`}
                  >
                    {exp.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <p className="text-xs text-cyan-400">
                {activeChar.faction}
                {activeChar.ageGender && (
                  <>
                    <span className="mx-1.5 text-slate-600">·</span>
                    <span>{activeChar.ageGender}</span>
                  </>
                )}
                {activeChar.mbti && (
                  <>
                    <span className="mx-1.5 text-slate-600">·</span>
                    <span>{activeChar.mbti}</span>
                  </>
                )}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-50 sm:text-3xl">
                {activeChar.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-300">
                {activeChar.rankOrIdentity}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <h3 className="text-xs font-semibold text-slate-400">외형</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeChar.appearance}
                </p>
              </div>
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <h3 className="text-xs font-semibold text-slate-400">성격</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeChar.personality}
                </p>
              </div>
            </div>

            {activeChar.speechStyle && (
              <div className="border border-slate-800 bg-[#070C17] p-4">
                <h3 className="text-xs font-semibold text-slate-400">말투 및 특징</h3>
                <p className="mt-1.5 text-sm text-slate-200">
                  {activeChar.speechStyle}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold text-cyan-300">
                  담당 업무 및 역할
                </h3>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-300">
                  {activeChar.duties.map((duty) => (
                    <li key={duty}>· {duty}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-cyan-300">
                  행동 원칙
                </h3>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-300">
                  {activeChar.principles.map((p) => (
                    <li key={p}>· {p}</li>
                  ))}
                </ul>
                {activeChar.restrictions && activeChar.restrictions.length > 0 && (
                  <div className="mt-4 border-t border-slate-800 pt-3">
                    <h4 className="text-xs font-semibold text-amber-300">
                      시스템 제한 사항
                    </h4>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-400">
                      {activeChar.restrictions.map((r) => (
                        <li key={r}>· {r}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-400">
            지휘관(&#123;&#123;user&#125;&#125;) 정보: 충무공함의 최종 결정권자. 대사·행동·생각·감정·의도·선택은 플레이어 입력에 의해 결정되며 임의로 대리 작성되지 않습니다.
          </div>
        </div>
      </section>
    </div>
  );
}
