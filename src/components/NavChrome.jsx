import { useEffect, useRef, useState } from 'react';
import { CHAPTERS, PROFILE } from '../data/portfolioData';

export function NavChrome({
  activeChapter,
  onSelectChapter,
  lang,
  onToggleLang,
  scrollMode,
  onToggleScrollMode,
  copy,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuBtnRef.current?.focus());
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && menuOpen) closeMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleJump = (id) => {
    closeMenu();
    onSelectChapter(id);
  };

  return (
    <>
      <header className="studio-nav">
        <button
          type="button"
          className="nav-brand"
          onClick={() => handleJump('home')}
          aria-label="Sahra Raditiya Fadillah Home"
        >
          <svg className="nav-mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
            <rect x="2" y="2" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M9 21V11h6.5a3.5 3.5 0 0 1 0 7H9m6 0 4.5 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
            <circle cx="23.5" cy="10.5" r="2.2" fill="var(--cobalt-bright)" />
          </svg>
          <span className="nav-brand-code">SR / 24</span>
        </button>

        <div className="nav-right">
          <button
            type="button"
            className="nav-lang-btn"
            onClick={onToggleLang}
            aria-label="Switch language between English and Indonesian"
          >
            {lang.toUpperCase()}
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            className={`nav-menu-btn ${menuOpen ? 'is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="studio-drawer"
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          >
            {menuOpen ? copy.close : copy.menu}
          </button>
        </div>
      </header>

      {/* 600PX OBSIDIAN STAGGERED SLIDE-OVER DRAWER */}
      <div
        className={`drawer-scrim ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={closeMenu}
      />

      <aside
        id="studio-drawer"
        className={`studio-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen ? '' : undefined}
      >
        <div className="drawer-aurora" aria-hidden="true" />

        <div className="drawer-top-bar">
          <span className="mono-micro">INDEX · 01 - 07</span>
          <div className="drawer-top-actions">
            <button
              type="button"
              className="drawer-mode-pill"
              onClick={onToggleScrollMode}
            >
              {scrollMode === 'chapters' ? copy.modeFlow : copy.modeChapters}
            </button>
            <button
              type="button"
              className="drawer-close-pill"
              onClick={closeMenu}
            >
              {copy.close}
            </button>
          </div>
        </div>

        <nav className="drawer-nav" aria-label="Chapter index">
          {CHAPTERS.map((ch) => {
            const isActive = activeChapter === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                className={`drawer-row ${isActive ? 'is-active' : ''}`}
                onClick={() => handleJump(ch.id)}
              >
                <span className="drawer-num">{ch.num}</span>
                <span className="drawer-label">
                  {isActive && <span className="drawer-dot" aria-hidden="true" />}
                  {lang === 'id' ? ch.idLabel : ch.en}
                </span>
                <span className="drawer-arrow" aria-hidden="true">↗</span>
              </button>
            );
          })}
        </nav>

        <div className="drawer-foot">
          <div>
            <span className="mono-micro">{copy.connect}</span>
            <div className="drawer-connect-links">
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp ↗
              </a>
              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
            </div>
          </div>
          <span className="mono-micro">{copy.origin}</span>
        </div>
      </aside>
    </>
  );
}

export function LightboxViewer({ items, index, onChangeIndex, onClose }) {
  const ref = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  const isOpen = Array.isArray(items) && items.length > 0 && index >= 0;
  const current = isOpen ? items[index] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      setZoomed(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    const handleClick = (e) => {
      if (e.target === dialog) dialog.close();
    };
    const handleKey = (e) => {
      if (!isOpen) return;
      if (e.key === 'z' || e.key === 'Z') setZoomed((z) => !z);
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((index + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((index - 1 + items.length) % items.length);
      }
    };
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, items, index, onChangeIndex, onClose]);

  return (
    <dialog ref={ref} className="yb-lightbox" closedby="any" aria-label={current?.caption || 'Preview'}>
      {current && (
        <div className="lb-shell">
          <div className="lb-bar">
            <span className="mono-micro">
              {items.length > 1 ? `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')} · ` : ''}
              {current.caption}
            </span>
            <div className="lb-actions">
              <button type="button" className="lb-btn" onClick={() => setZoomed((z) => !z)}>
                {zoomed ? '100%' : 'Zoom (Z)'}
              </button>
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lb-btn"
                    onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="lb-btn"
                    onClick={() => onChangeIndex((index + 1) % items.length)}
                  >
                    →
                  </button>
                </>
              )}
              <button type="button" className="lb-btn" onClick={onClose}>
                Close ×
              </button>
            </div>
          </div>

          <div className={`lb-stage ${zoomed ? 'is-zoomed' : ''}`} onClick={() => setZoomed((z) => !z)}>
            <img src={current.src} alt={current.caption || 'Preview image'} />
          </div>
        </div>
      )}
    </dialog>
  );
}
