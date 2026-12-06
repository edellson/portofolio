import { useCallback, useEffect, useRef, useState } from 'react';
import { ChapterAbout } from './components/ChapterAbout';
import { ChapterCapabilities } from './components/ChapterCapabilities';
import { ChapterContact } from './components/ChapterContact';
import { ChapterCredentials } from './components/ChapterCredentials';
import { ChapterHome } from './components/ChapterHome';
import { ChapterResearch } from './components/ChapterResearch';
import { ChapterWork } from './components/ChapterWork';
import { LightboxViewer, NavChrome } from './components/NavChrome';
import { CHAPTERS, COPY } from './data/portfolioData';

export function App() {
  const [lang, setLang] = useState('en');
  const [activeChapter, setActiveChapter] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return CHAPTERS.some((c) => c.id === hash) ? hash : 'home';
  });
  const [scrollMode, setScrollMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 960 ? 'flow' : 'chapters'
  );
  const [pullProgress, setPullProgress] = useState(0);
  const [pullDir, setPullDir] = useState(0);
  const [lightbox, setLightbox] = useState({ items: [], index: -1 });

  const pullAccumRef = useRef(0);
  const pullResetTimerRef = useRef(0);

  const copy = COPY[lang] ?? COPY.en;
  const activeIdx = Math.max(0, CHAPTERS.findIndex((c) => c.id === activeChapter));
  const currentMeta = CHAPTERS[activeIdx] ?? CHAPTERS[0];
  const prevMeta = activeIdx > 0 ? CHAPTERS[activeIdx - 1] : null;
  const nextMeta = activeIdx < CHAPTERS.length - 1 ? CHAPTERS[activeIdx + 1] : null;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.navTone = currentMeta.tone;
    document.documentElement.dataset.scrollMode = scrollMode;
  }, [currentMeta.tone, scrollMode]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 960) {
        setScrollMode('flow');
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Track active section in Flow mode so nav tone updates dynamically on scroll
  useEffect(() => {
    if (scrollMode !== 'flow') return;
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best?.target?.id) {
          setActiveChapter(best.target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [scrollMode]);

  const jumpChapter = useCallback(
    (id) => {
      if (!CHAPTERS.some((c) => c.id === id)) return;
      setActiveChapter(id);
      setPullProgress(0);
      setPullDir(0);
      pullAccumRef.current = 0;
      window.history.replaceState(null, '', `#${id}`);

      if (scrollMode === 'chapters') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        window.requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    },
    [scrollMode]
  );

  // Desktop Scroll-Pull Tension Engine in Chapters Mode
  useEffect(() => {
    if (scrollMode !== 'chapters') return;

    const threshold = 240;
    const onWheel = (e) => {
      if (lightbox.index >= 0) return;
      const doc = document.documentElement;
      const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 4;
      const atTop = window.scrollY <= 2;

      if (e.deltaY > 0 && atBottom && nextMeta) {
        pullAccumRef.current = Math.max(0, pullAccumRef.current) + Math.min(90, e.deltaY);
        setPullDir(1);
        setPullProgress(Math.min(1, pullAccumRef.current / threshold));
        if (pullAccumRef.current >= threshold) {
          jumpChapter(nextMeta.id);
        }
      } else if (e.deltaY < 0 && atTop && prevMeta) {
        pullAccumRef.current = Math.min(0, pullAccumRef.current) + Math.max(-90, e.deltaY);
        setPullDir(-1);
        setPullProgress(Math.min(1, Math.abs(pullAccumRef.current) / threshold));
        if (Math.abs(pullAccumRef.current) >= threshold) {
          jumpChapter(prevMeta.id);
        }
      } else {
        pullAccumRef.current = 0;
        setPullProgress(0);
        setPullDir(0);
      }

      window.clearTimeout(pullResetTimerRef.current);
      pullResetTimerRef.current = window.setTimeout(() => {
        pullAccumRef.current = 0;
        setPullProgress(0);
        setPullDir(0);
      }, 420);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.clearTimeout(pullResetTimerRef.current);
    };
  }, [scrollMode, nextMeta, prevMeta, jumpChapter, lightbox.index]);

  const openLightbox = useCallback((items, index = 0) => {
    setLightbox({ items, index });
  }, []);

  const showChapter = (id) => scrollMode === 'flow' || activeChapter === id;

  return (
    <div className="yb-app">
      <a href="#main-stage" className="skip-link">
        {copy.skip}
      </a>

      <NavChrome
        activeChapter={activeChapter}
        onSelectChapter={jumpChapter}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'id' : 'en'))}
        scrollMode={scrollMode}
        onToggleScrollMode={() =>
          setScrollMode((m) => (m === 'chapters' ? 'flow' : 'chapters'))
        }
        copy={copy.nav}
      />

      {/* SCROLL-PULL TENSION INDICATOR */}
      {scrollMode === 'chapters' && pullProgress > 0.04 && (
        <div
          className={`pull-indicator ${pullDir > 0 ? 'is-bottom' : 'is-top'}`}
          aria-hidden="true"
        >
          <span
            className="pull-fill"
            style={{ transform: `scaleX(${pullProgress.toFixed(3)})` }}
          />
        </div>
      )}

      <main id="main-stage">
        {showChapter('home') && (
          <ChapterHome copy={copy.home} lang={lang} onJumpChapter={jumpChapter} />
        )}
        {showChapter('capabilities') && (
          <ChapterCapabilities
            copy={copy.capabilities}
            onJumpChapter={jumpChapter}
            onOpenLightbox={openLightbox}
          />
        )}
        {showChapter('work') && (
          <ChapterWork copy={copy.work} lang={lang} onOpenLightbox={openLightbox} />
        )}
        {showChapter('research') && (
          <ChapterResearch copy={copy.research} lang={lang} onJumpChapter={jumpChapter} />
        )}
        {showChapter('about') && <ChapterAbout copy={copy.about} />}
        {showChapter('credentials') && (
          <ChapterCredentials copy={copy.credentials} onOpenLightbox={openLightbox} />
        )}
        {showChapter('contact') && (
          <ChapterContact copy={copy.contact} lang={lang} onJumpChapter={jumpChapter} />
        )}

        {/* CHAPTER FOOTER STEPPER IN CHAPTER MODE */}
        {scrollMode === 'chapters' && (
          <div className={`chapter-rail chapter-rail--${currentMeta.tone}`}>
            <div className="wrap chapter-rail-inner">
              {prevMeta ? (
                <button
                  type="button"
                  className="rail-step-btn"
                  onClick={() => jumpChapter(prevMeta.id)}
                >
                  ← {prevMeta.num} {lang === 'id' ? prevMeta.idLabel : prevMeta.en}
                </button>
              ) : (
                <span className="mono-micro">01 / 07 · {currentMeta.en}</span>
              )}

              <div className="rail-dots" role="tablist" aria-label="Chapter switcher">
                {CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={ch.id === activeChapter}
                    aria-label={`${ch.num} ${ch.en}`}
                    className={`rail-pip ${ch.id === activeChapter ? 'is-active' : ''}`}
                    onClick={() => jumpChapter(ch.id)}
                  />
                ))}
              </div>

              {nextMeta ? (
                <button
                  type="button"
                  className="rail-step-btn rail-step-btn--next"
                  onClick={() => jumpChapter(nextMeta.id)}
                >
                  {nextMeta.num} {lang === 'id' ? nextMeta.idLabel : nextMeta.en} →
                </button>
              ) : (
                <button
                  type="button"
                  className="rail-step-btn"
                  onClick={() => jumpChapter('home')}
                >
                  01 {lang === 'id' ? 'BERANDA' : 'HOME'} ↑
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      <LightboxViewer
        items={lightbox.items}
        index={lightbox.index}
        onChangeIndex={(next) => setLightbox((prev) => ({ ...prev, index: next }))}
        onClose={() => setLightbox({ items: [], index: -1 })}
      />
    </div>
  );
}

export default App;
