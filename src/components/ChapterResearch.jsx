import { useMemo, useState } from 'react';
import { PUBLICATIONS } from '../data/portfolioData';

export function ChapterResearch({ copy, lang, onJumpChapter }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((p) => {
      if (filter !== 'all' && p.category !== filter) return false;
      if (!q) return true;
      return [p.title, p.venue, p.roleEn, p.roleId, p.summaryEn, p.summaryId, p.doiLabel]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [filter, query]);

  const copyCitation = async (item) => {
    try {
      await navigator.clipboard?.writeText(item.citation);
    } catch {
      // Safe fallback
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2000);
  };

  return (
    <section id="research" className="chapter chapter--stone">
      <div className="wrap res-inner">
        <div className="split-head">
          <div>
            <span className="mono-micro mono-cobalt">{copy.eyebrow}</span>
            <h2 className="mega-h2">{copy.title}</h2>
          </div>
          <p className="lead-on-light">{copy.lead}</p>
        </div>

        <div className="res-controls">
          <div className="seg-pills" role="group" aria-label="Filter publications">
            {[
              { id: 'all', label: copy.all },
              { id: 'journal', label: copy.journal },
              { id: 'conference', label: copy.conf },
              { id: 'ip', label: copy.ip },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                className={`stone-pill ${filter === btn.id ? 'is-active' : ''}`}
                aria-pressed={filter === btn.id}
                onClick={() => setFilter(btn.id)}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <input
            id="research-search"
            name="research-search"
            type="search"
            className="stone-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPh}
            aria-label={copy.searchPh}
          />
        </div>

        <div className="pub-ledger">
          {filtered.map((item, idx) => (
            <article key={item.id} className="pub-row">
              <span className="pub-row-num">{String(idx + 1).padStart(2, '0')}</span>
              <div className="pub-row-main">
                <div className="pub-row-meta mono-micro">
                  <span className="pub-row-role">{lang === 'id' ? item.roleId : item.roleEn}</span>
                  <span>{item.venue}</span>
                  <span>{item.year}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{lang === 'id' ? item.summaryId : item.summaryEn}</p>
              </div>
              <div className="pub-row-actions">
                <span className="mono-micro">{item.doiLabel}</span>
                <div className="pub-row-btns">
                  {item.doi && (
                    <a
                      href={item.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cobalt-sm"
                    >
                      {copy.openDoi}
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn-line-sm"
                    onClick={() => copyCitation(item)}
                  >
                    {copiedId === item.id ? `✓ ${copy.copiedCite}` : copy.copyCite}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* DIAGONAL KINETIC VELOCITY BAND */}
      <div className="velocity-band" aria-hidden="true">
        <div className="velocity-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i}>JAIC VOL. 10 / ICDSG 2026 / HKI 001447044 / WIRELESS TCP / DEEP LEARNING /&nbsp;</span>
          ))}
        </div>
      </div>

      {/* EDITORIAL SPLIT FAQ */}
      <div className="wrap faq-grid">
        <div className="faq-left">
          <span className="mono-micro mono-cobalt">{copy.faqEyebrow}</span>
          <h3 className="faq-h3">{copy.faqTitle}</h3>
          <button
            type="button"
            className="btn-underline"
            onClick={() => onJumpChapter('contact')}
          >
            {copy.faqCta}
          </button>
        </div>

        <div className="faq-list">
          {copy.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className={`qa-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="qa-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <span>{faq.q}</span>
                  <span className="qa-sign" aria-hidden="true">
                    {isOpen ? '×' : '+'}
                  </span>
                </button>
                {isOpen && <p className="qa-answer">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
