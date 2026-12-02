import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { buildSearchIndex } from '../data/loreData';
import { PageId, SearchResultItem } from '../types/lore';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (pageId: PageId, subTab?: string, itemId?: string) => void;
}

const CATEGORY_FILTERS = [
  '전체',
  '세계관',
  '조우 세력',
  '충무공함',
  '메카',
  '인물',
  '게임 시스템',
] as const;

export function SearchModal({
  isOpen,
  onClose,
  onSelectResult,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const inputRef = useRef<HTMLInputElement>(null);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
      setSelectedCategory('전체');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    return searchIndex.filter((item) => {
      const matchesCategory =
        selectedCategory === '전체' || item.category.startsWith(selectedCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory, searchIndex]);

  if (!isOpen) return null;

  const handleChoose = (item: SearchResultItem) => {
    onSelectResult(item.pageId, item.subTab, item.itemId);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="세계관 통합 검색"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#03060C]/85 px-4 pt-12 pb-8 backdrop-blur-sm sm:pt-20"
      onClick={onClose}
    >
      <div
        className="hud-frame flex max-h-[82vh] w-full max-w-2xl flex-col border border-cyan-500/35 bg-[#0A1120] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="인물, 함선, 메카, 세력, 자원, 게임 규칙 검색..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="검색 창 닫기"
            className="inline-flex h-8 w-8 items-center justify-center border border-slate-800 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-800/80 px-4 py-2.5">
          {CATEGORY_FILTERS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[34px] border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-slate-300">
                일치하는 데이터베이스 항목이 없습니다.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                다른 검색어를 입력하거나 분류 필터를 초기화해 주세요.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/70">
              {filteredResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleChoose(item)}
                  className="group flex w-full items-start justify-between gap-4 px-3 py-3 text-left transition-colors hover:bg-slate-800/40 focus-visible:outline-none focus-visible:bg-slate-800/60"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-cyan-400/90">
                      {item.category}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-slate-100 group-hover:text-cyan-200">
                      {item.title}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {item.snippet}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-2 h-4 w-4 shrink-0 text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800/80 px-4 py-2 text-xs text-slate-500">
          <span>검색 결과 {filteredResults.length}건</span>
          <span>ESC 닫기</span>
        </div>
      </div>
    </div>
  );
}
