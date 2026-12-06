import { useMemo, useState } from 'react';
import { CREDENTIALS, FEATURED_CERTS } from '../data/portfolioData';

export function ChapterCredentials({ copy, onOpenLightbox }) {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CREDENTIALS.filter((c) => {
      if (cat !== 'all' && c.cat !== cat) return false;
      if (!q) return true;
      return [c.title, c.issuer, c.date, c.code].join(' ').toLowerCase().includes(q);
    });
  }, [cat, query]);

  const openCertGallery = (startIdx) => {
    onOpenLightbox(
      FEATURED_CERTS.map((c) => ({ src: c.src, caption: `${c.title} (${c.code})` })),
      startIdx
    );
  };

  const handleCopy = async (item) => {
    try {
      await navigator.clipboard?.writeText(item.code);
    } catch {
      // Safe fallback
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId((p) => (p === item.id ? null : p)), 2000);
  };

  return (
    <section id="credentials" className="chapter chapter--stone">
      <div className="wrap cred-inner">
        <div className="split-head">
          <div>
            <span className="mono-micro mono-cobalt">{copy.eyebrow}</span>
            <h2 className="mega-h2">{copy.title}</h2>
          </div>
          <p className="lead-on-light">{copy.lead}</p>
        </div>

        {/* 3-FRAME MUSEUM CERTIFICATE EXHIBITION WALL */}
        <div className="cert-wall">
          {FEATURED_CERTS.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              className="cert-frame"
              onClick={() => openCertGallery(idx)}
            >
              <div className="cert-mat">
                <img src={cert.src} alt={cert.title} loading="lazy" />
              </div>
              <div className="cert-placard">
                <div>
                  <strong>{cert.title}</strong>
                  <span className="mono-micro">{cert.code}</span>
                </div>
                <span className="cert-inspect">{copy.inspect}</span>
              </div>
            </button>
          ))}
        </div>

        {/* SEARCHABLE 11-ITEM CREDENTIALS LEDGER */}
        <div className="res-controls">
          <div className="seg-pills" role="group" aria-label="Filter credentials">
            {[
              { id: 'all', label: copy.all },
              { id: 'honor', label: copy.honor },
              { id: 'ai', label: copy.ai },
              { id: 'security', label: copy.security },
              { id: 'pro', label: copy.pro },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                className={`stone-pill ${cat === b.id ? 'is-active' : ''}`}
                aria-pressed={cat === b.id}
                onClick={() => setCat(b.id)}
              >
                {b.label}
              </button>
            ))}
          </div>

          <input
            id="credentials-search"
            name="credentials-search"
            type="search"
            className="stone-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPh}
            aria-label={copy.searchPh}
          />
        </div>

        <div className="cert-ledger">
          {filtered.map((item, idx) => (
            <div key={item.id} className="cert-ledger-row">
              <span className="pub-row-num">{String(idx + 1).padStart(2, '0')}</span>
              <div className="cert-ledger-main">
                <strong>{item.title}</strong>
                <span>
                  {item.issuer} · {item.date}
                </span>
              </div>
              <code className="cert-code-chip">{item.code}</code>
              <div className="cert-ledger-btns">
                {item.img && (
                  <button
                    type="button"
                    className="btn-line-sm"
                    onClick={() => onOpenLightbox([{ src: item.img, caption: `${item.title} (${item.code})` }], 0)}
                  >
                    {copy.inspect}
                  </button>
                )}
                <button
                  type="button"
                  className="btn-line-sm"
                  onClick={() => handleCopy(item)}
                >
                  {copiedId === item.id ? `✓ ${copy.copied}` : copy.copyId}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
