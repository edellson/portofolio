import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { ChromeAsterisk } from './ChapterCapabilities';

export function ChapterContact({ copy, lang, onJumpChapter }) {
  const [scopeIdx, setScopeIdx] = useState(0);
  const [formatIdx, setFormatIdx] = useState(0);
  const [note, setNote] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [clock, setClock] = useState('--:-- WIB');

  useEffect(() => {
    const tick = () => {
      try {
        const s = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setClock(`${s} WIB`);
      } catch {
        setClock('WIB');
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const selectedScope = copy.scopes[scopeIdx] ?? copy.scopes[0];
  const selectedFormat = copy.formats[formatIdx] ?? copy.formats[0];

  const composedText = `${copy.letterPre} ${selectedScope}. ${copy.letterMid} ${selectedFormat}.${
    note.trim() ? ` ${copy.letterNotePrefix} ${note.trim()}` : ''
  }`;

  const waHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(composedText)}`;
  const mailHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${selectedScope}`
  )}&body=${encodeURIComponent(composedText)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(PROFILE.email);
    } catch {
      // Safe fallback
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="contact" className="chapter chapter--cobalt chapter--contact">
      {/* ACT I: SIGNATURE MONOGRAM APERTURE CHAMBER */}
      <div className="portal-chamber">
        <div className="portal-corners mono-micro">
          <span>{copy.portalTag} |</span>
          <span>MAJALENGKA · {PROFILE.coords}</span>
        </div>

        <div className="portal-center">
          <div className="portal-reticle" aria-hidden="true" />
          <div className="portal-word" aria-hidden="true">
            SAHRA
          </div>
          <p className="portal-sub">{copy.portalSub}</p>
          <a href="#madlibs-desk" className="portal-skip">
            {copy.portalSkip}
          </a>
        </div>
      </div>

      {/* ACT II: EDITORIAL MAD-LIBS LIVE LETTER COMPOSER */}
      <div id="madlibs-desk" className="wrap contact-inner">
        <div className="contact-status-bar">
          <div className="contact-clock mono-micro">
            <span className="pulse-dot pulse-dot--white" aria-hidden="true" />
            <span>
              {clock} · {copy.openHours}
            </span>
          </div>
          <ChromeAsterisk className="contact-ornament" />
        </div>

        {/* GIANT LIVE-UPDATING EDITORIAL SENTENCE */}
        <blockquote className="madlibs-quote" aria-live="polite">
          “{copy.letterPre}{' '}
          <u className="madlibs-slot">{selectedScope}</u>. {copy.letterMid}{' '}
          <u className="madlibs-slot">{selectedFormat}</u>.
          {note.trim() && (
            <>
              {' '}
              <span className="madlibs-note-echo">{note.trim()}</span>
            </>
          )}
          ”
        </blockquote>

        {/* 3-COLUMN INTERACTIVE MAD-LIBS SELECTORS */}
        <div className="madlibs-controls">
          <div className="madlibs-col">
            <span className="mono-micro mono-on-cobalt">{copy.q1}</span>
            <div className="madlibs-pills">
              {copy.scopes.map((sc, idx) => (
                <button
                  key={sc}
                  type="button"
                  className={`cobalt-pill ${idx === scopeIdx ? 'is-active' : ''}`}
                  aria-pressed={idx === scopeIdx}
                  onClick={() => setScopeIdx(idx)}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>

          <div className="madlibs-col">
            <span className="mono-micro mono-on-cobalt">{copy.q2}</span>
            <div className="madlibs-pills">
              {copy.formats.map((fmt, idx) => (
                <button
                  key={fmt}
                  type="button"
                  className={`cobalt-pill ${idx === formatIdx ? 'is-active' : ''}`}
                  aria-pressed={idx === formatIdx}
                  onClick={() => setFormatIdx(idx)}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="madlibs-col">
            <label htmlFor="madlibs-note" className="mono-micro mono-on-cobalt">
              {copy.q3}
            </label>
            <textarea
              id="madlibs-note"
              rows={3}
              className="cobalt-textarea"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={copy.notePh}
            />
          </div>
        </div>

        <div className="madlibs-cta-row">
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-white-xl">
            {copy.sendWa}
          </a>
          <a href={mailHref} className="btn-outline-white">
            {copy.sendMail}
          </a>
        </div>

        {/* BOTTOM FOOTER BAR: EMAIL COPY, LINKEDIN & PDF DOWNLOADS */}
        <footer className="contact-foot">
          <div className="contact-foot-col">
            <span className="mono-micro mono-on-cobalt">
              {lang === 'id' ? 'KONTAK LANGSUNG' : 'DIRECT'}
            </span>
            <div className="contact-direct-row">
              <button type="button" className="contact-copy-btn" onClick={handleCopyEmail}>
                {PROFILE.email} · {copiedEmail ? `✓ ${copy.copiedEmail}` : copy.copyEmail}
              </button>
              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-foot-link"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="contact-foot-col">
            <span className="mono-micro mono-on-cobalt">{copy.downloads}</span>
            <div className="contact-direct-row">
              <a href={PROFILE.downloads.cvEn} download className="contact-foot-link">
                CV (EN) ↓
              </a>
              <a href={PROFILE.downloads.cvId} download className="contact-foot-link">
                CV (ID) ↓
              </a>
              <a href={PROFILE.downloads.monograph} download className="contact-foot-link">
                {lang === 'id' ? 'Portofolio PDF ↓' : 'Monograph PDF ↓'}
              </a>
            </div>
          </div>

          <button
            type="button"
            className="contact-top-btn"
            onClick={() => onJumpChapter('home')}
          >
            {copy.top}
          </button>
        </footer>
      </div>
    </section>
  );
}
