/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { CharactersPage } from './components/pages/CharactersPage';
import { MainPage } from './components/pages/MainPage';
import { MechaPage } from './components/pages/MechaPage';
import { ShipPage } from './components/pages/ShipPage';
import { SystemPage } from './components/pages/SystemPage';
import { WorldPage } from './components/pages/WorldPage';
import { PageId } from './types/lore';

const SECTION_ORDER: PageId[] = [
  'main',
  'world',
  'ship',
  'mecha',
  'characters',
  'systems',
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('main');
  const [worldTarget, setWorldTarget] = useState<{
    subTab?: string;
    itemId?: string;
    nonce: number;
  }>({ nonce: 0 });
  const [shipTarget, setShipTarget] = useState<{
    subTab?: string;
    itemId?: string;
    nonce: number;
  }>({ nonce: 0 });
  const [mechaTarget, setMechaTarget] = useState<{
    itemId?: string;
    nonce: number;
  }>({ nonce: 0 });
  const [charTarget, setCharTarget] = useState<{
    itemId?: string;
    nonce: number;
  }>({ nonce: 0 });
  const [systemTarget, setSystemTarget] = useState<{
    subTab?: string;
    itemId?: string;
    nonce: number;
  }>({ nonce: 0 });
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavigate = useCallback(
    (page: PageId, nextSubTab?: string, nextItemId?: string) => {
      const nonce = Date.now();
      if (page === 'world') {
        setWorldTarget({ subTab: nextSubTab, itemId: nextItemId, nonce });
      } else if (page === 'ship') {
        setShipTarget({ subTab: nextSubTab, itemId: nextItemId, nonce });
      } else if (page === 'mecha') {
        setMechaTarget({ itemId: nextItemId, nonce });
      } else if (page === 'characters') {
        setCharTarget({ itemId: nextItemId, nonce });
      } else if (page === 'systems') {
        setSystemTarget({ subTab: nextSubTab, itemId: nextItemId, nonce });
      }

      setActivePage(page);

      requestAnimationFrame(() => {
        if (page === 'main' && !nextSubTab && !nextItemId) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(`section-${page}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },
    [],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id.replace('section-', '') as PageId;
          if (SECTION_ORDER.includes(id)) {
            setActivePage(id);
          }
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.15, 0.35],
      },
    );

    SECTION_ORDER.forEach((id) => {
      const el = document.getElementById(`section-${id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#060A13] text-slate-100 tactical-grid-bg">
      <Header
        activePage={activePage}
        onNavigate={(page) => handleNavigate(page)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1280px] flex-1 space-y-16 px-4 py-8 sm:space-y-24 sm:px-6 lg:py-10">
        <section id="section-main" className="scroll-mt-20">
          <MainPage onNavigate={handleNavigate} />
        </section>

        <section
          id="section-world"
          className="scroll-mt-20 border-t border-slate-800/80 pt-14 sm:pt-20"
        >
          <WorldPage
            initialSubTab={worldTarget.subTab}
            selectedItemId={worldTarget.itemId}
            navNonce={worldTarget.nonce}
          />
        </section>

        <section
          id="section-ship"
          className="scroll-mt-20 border-t border-slate-800/80 pt-14 sm:pt-20"
        >
          <ShipPage
            initialSubTab={shipTarget.subTab}
            selectedItemId={shipTarget.itemId}
            navNonce={shipTarget.nonce}
          />
        </section>

        <section
          id="section-mecha"
          className="scroll-mt-20 border-t border-slate-800/80 pt-14 sm:pt-20"
        >
          <MechaPage
            selectedItemId={mechaTarget.itemId}
            navNonce={mechaTarget.nonce}
          />
        </section>

        <section
          id="section-characters"
          className="scroll-mt-20 border-t border-slate-800/80 pt-14 sm:pt-20"
        >
          <CharactersPage
            selectedItemId={charTarget.itemId}
            navNonce={charTarget.nonce}
          />
        </section>

        <section
          id="section-systems"
          className="scroll-mt-20 border-t border-slate-800/80 pt-14 sm:pt-20"
        >
          <SystemPage
            initialSubTab={systemTarget.subTab}
            selectedItemId={systemTarget.itemId}
            navNonce={systemTarget.nonce}
          />
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#050810] py-6">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
          <p>
            《멸망한 인류의 최후요람》 공식 세계관 및 게임 가이드 데이터베이스
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('main')}
              className="hover:text-slate-300 transition-colors whitespace-nowrap"
            >
              메인
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('world')}
              className="hover:text-slate-300 transition-colors whitespace-nowrap"
            >
              세계관
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('ship')}
              className="hover:text-slate-300 transition-colors whitespace-nowrap"
            >
              충무공함
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('mecha')}
              className="hover:text-slate-300 transition-colors whitespace-nowrap"
            >
              메카
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('characters')}
              className="hover:text-slate-300 transition-colors whitespace-nowrap"
            >
              인물
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('systems')}
              className="hover:text-slate-300 transition-colors whitespace-nowrap"
            >
              게임 시스템
            </button>
          </div>
        </div>
      </footer>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleNavigate}
      />
    </div>
  );
}
