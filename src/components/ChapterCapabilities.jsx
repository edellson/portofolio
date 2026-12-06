import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

function CobaltDotField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(300, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(0, 0, rect.width, rect.height);
      const gap = 36;
      ctx.fillStyle = 'rgba(220, 232, 255, 0.16)';
      for (let y = 18; y < rect.height; y += gap) {
        for (let x = 18; x < rect.width; x += gap) {
          ctx.beginPath();
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return <canvas ref={ref} className="cap-dot-canvas" aria-hidden="true" />;
}

export function ChromeAsterisk({ className = '' }) {
  return (
    <svg className={`chrome-ornament ${className}`} viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
      <defs>
        <radialGradient id="sr-chrome-grad" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#B8D0FF" />
          <stop offset="76%" stopColor="#3B69D6" />
          <stop offset="100%" stopColor="#081433" />
        </radialGradient>
      </defs>
      <g fill="url(#sr-chrome-grad)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse key={deg} cx="60" cy="24" rx="11" ry="26" transform={`rotate(${deg} 60 60)`} />
        ))}
        <circle cx="60" cy="60" r="14" />
      </g>
    </svg>
  );
}

const TICKER_ITEMS = [
  'JAIC JOURNAL',
  'UPI PURWAKARTA',
  'ICDSG 2026',
  'ICETI 2026',
  'IConVET 2026',
  'HKI DJKI 001447044',
  'HUAWEI ICT ACADEMY',
  'GOOGLE CLOUD',
  'IBM',
  'MERDEKA SIBER',
  'SMKN 1 CIBATU',
  'RBM BIMBEL',
];

export function ChapterCapabilities({ copy, onJumpChapter, onOpenLightbox }) {
  return (
    <section id="capabilities" className="chapter chapter--cobalt">
      <CobaltDotField />

      <div className="wrap cap-inner">
        {/* SPLIT HEADER + CHROME ORNAMENT */}
        <div className="cap-head-grid">
          <div>
            <span className="pill-dark">{copy.pill}</span>
            <h2 className="mega-h2 mega-h2--white">{copy.title}</h2>
          </div>
          <div className="cap-head-right">
            <ChromeAsterisk className="cap-ornament" />
            <p className="lead-on-cobalt">{copy.lead}</p>
            <button
              type="button"
              className="btn-white-pill"
              onClick={() => onJumpChapter('work')}
            >
              {copy.cta}
            </button>
          </div>
        </div>

        {/* INFINITE MONOCHROME VENUES & CREDENTIALS MARQUEE */}
        <div className="trusted-band">
          <span className="mono-micro mono-on-cobalt">{copy.tickerLabel}</span>
          <div className="marquee-mask">
            <div className="marquee-track">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="marquee-logo">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 6-TILE ASYMMETRIC CURATED MULTI-TONE LIVING BENTO BOARD */}
        <div className="bento-hint-row">
          <span className="mono-micro mono-on-cobalt">// {copy.demoHint}</span>
        </div>

        <div className="svc-bento">
          {/* TILE 01 (2x2 OBSIDIAN): LIVE RF STANDING-WAVE & SLOTTED PROBE MINI-DEMO */}
          <article className="bento-tile tile-01">
            <div className="tile-top">
              <span className="mono-micro">01 · RF HARDWARE</span>
              <span className="tile-ring" aria-hidden="true" />
            </div>

            <div className="mini-demo mini-demo--rf" aria-hidden="true">
              <div className="rf-mini-bar">
                <span>40 CM AL COAX</span>
                <span className="rf-mini-badge">VSWR 1.35</span>
              </div>
              <svg viewBox="0 0 320 96" className="rf-mini-svg">
                <path
                  d="M0 64 Q 40 16, 80 64 T 160 64 T 240 64 T 320 64"
                  fill="none"
                  stroke="#6DA3FF"
                  strokeWidth="2.5"
                />
                <path
                  d="M0 64 Q 40 16, 80 64 T 160 64 T 240 64 T 320 64"
                  fill="none"
                  stroke="#FF785A"
                  strokeWidth="1.8"
                  strokeDasharray="6 8"
                  className="anim-dash"
                />
                <g className="anim-probe-sweep">
                  <line x1="60" y1="8" x2="60" y2="88" stroke="#F2C84B" strokeWidth="1.5" strokeDasharray="3 3" />
                  <circle cx="60" cy="40" r="5" fill="#FF785A" />
                </g>
              </svg>
              <div className="rf-mini-pipe">
                <span className="rf-mini-slot" />
                <span className="rf-mini-carriage" />
              </div>
            </div>

            <div className="tile-copy">
              <h3>{copy.tiles[0].title}</h3>
              <p>{copy.tiles[0].sub}</p>
            </div>
          </article>

          {/* TILE 02 (WARM CREAM): LIVE RBM MULTI-ROLE WEB MINI-DEMO */}
          <article className="bento-tile tile-02">
            <div className="tile-top">
              <span className="mono-micro">02 · FULL-STACK</span>
              <span className="tile-ring" aria-hidden="true" />
            </div>

            <div className="mini-demo mini-demo--web" aria-hidden="true">
              <div className="mini-web-head">
                <span className="mini-pill-blue">rbmbimbel.com</span>
                <span className="mini-pill-live">4 ROLES</span>
              </div>
              <div className="mini-bars">
                <span style={{ '--h': '62%' }} />
                <span style={{ '--h': '88%' }} />
                <span style={{ '--h': '54%' }} />
                <span style={{ '--h': '94%' }} />
                <span style={{ '--h': '76%' }} />
              </div>
            </div>

            <div className="tile-copy">
              <h3>{copy.tiles[1].title}</h3>
              <p>{copy.tiles[1].sub}</p>
            </div>
          </article>

          {/* TILE 03 (ICY SKY): LIVE ANDROID QR CHECK-IN MINI-DEMO */}
          <article className="bento-tile tile-03">
            <div className="tile-top">
              <span className="mono-micro">03 · ANDROID APK</span>
              <span className="tile-ring" aria-hidden="true" />
            </div>

            <div className="mini-demo mini-demo--qr" aria-hidden="true">
              <div className="qr-frame">
                <span className="qr-laser" />
                <span className="qr-grid-icon">QR</span>
              </div>
              <div className="qr-status">
                <strong>FLUTTER APK</strong>
                <span className="qr-ok">✓ CHECK-IN OK</span>
              </div>
            </div>

            <div className="tile-copy">
              <h3>{copy.tiles[2].title}</h3>
              <p>{copy.tiles[2].sub}</p>
            </div>
          </article>

          {/* TILE 04 (CRISP WHITE): LIVE TCP BURST LOSS MINI-DEMO */}
          <article className="bento-tile tile-04">
            <div className="tile-top">
              <span className="mono-micro">04 · WIRELESS TCP</span>
              <span className="tile-ring" aria-hidden="true" />
            </div>

            <div className="mini-demo mini-demo--tcp" aria-hidden="true">
              <div className="tcp-burst-band" />
              <svg viewBox="0 0 220 58" className="tcp-mini-svg">
                <polyline points="0,14 60,12 100,18 140,14 220,12" fill="none" stroke="#0F3CC9" strokeWidth="2.4" />
                <polyline points="0,24 55,22 86,44 135,28 220,24" fill="none" stroke="#B47B00" strokeWidth="2" />
                <polyline points="0,34 55,34 86,52 135,40 220,34" fill="none" stroke="#C42F16" strokeWidth="1.8" />
              </svg>
              <span className="mono-micro">BBR · CUBIC · RENO</span>
            </div>

            <div className="tile-copy">
              <h3>{copy.tiles[3].title}</h3>
              <p>{copy.tiles[3].sub}</p>
            </div>
          </article>

          {/* TILE 05 (MUSTARD GOLD): DEEP LEARNING & VOSVIEWER MINI-DEMO */}
          <article className="bento-tile tile-05">
            <div className="tile-top">
              <span className="mono-micro">05 · AI & BIBLIOMETRICS</span>
              <span className="tile-ring" aria-hidden="true" />
            </div>

            <div className="mini-demo mini-demo--ai" aria-hidden="true">
              <div className="ai-node-cluster">
                <span className="ai-dot ai-dot--1" />
                <span className="ai-dot ai-dot--2" />
                <span className="ai-dot ai-dot--3" />
                <span className="ai-reticle" />
              </div>
              <span className="mono-micro">1,158 SCOPUS · GRAD-CAM</span>
            </div>

            <div className="tile-copy">
              <h3>{copy.tiles[4].title}</h3>
              <p>{copy.tiles[4].sub}</p>
            </div>
          </article>

          {/* TILE 06 (DEEP MIDNIGHT NAVY): HARDENED SECURITY & TUNNEL RACK */}
          <article className="bento-tile tile-06">
            <div className="tile-top">
              <span className="mono-micro">06 · SECURITY</span>
              <span className="tile-ring" aria-hidden="true" />
            </div>

            <div className="mini-demo mini-demo--sec" aria-hidden="true">
              <div className="sec-rack-row">
                <span>JWT / RBAC</span>
                <span className="sec-pill">ENFORCED</span>
              </div>
              <div className="sec-rack-row">
                <span>SQL PARAM</span>
                <span className="sec-pill">100%</span>
              </div>
              <div className="sec-rack-row">
                <span>CF TUNNEL</span>
                <span className="sec-pill">TLS 1.3</span>
              </div>
            </div>

            <div className="tile-copy">
              <h3>{copy.tiles[5].title}</h3>
              <p>{copy.tiles[5].sub}</p>
            </div>
          </article>
        </div>

        {/* 4-STEP ENGINEERING METHOD + DOCUMENTARY PHOTOS */}
        <div className="method-grid">
          <div className="method-left">
            <span className="mono-micro mono-on-cobalt">{copy.methodEyebrow}</span>
            <h3 className="method-h3">{copy.methodTitle}</h3>
            <div className="method-cards">
              {copy.steps.map((st, idx) => (
                <div key={st.num} className={`method-card method-card--${idx + 1}`}>
                  <div className="method-card-top">
                    <span className="mono-micro">{st.num}</span>
                    <div className="step-bars" aria-hidden="true">
                      {[0, 1, 2, 3].map((b) => (
                        <span key={b} className={b <= idx ? 'is-lit' : ''} />
                      ))}
                    </div>
                  </div>
                  <strong>{st.name}</strong>
                  <p>{st.desc}</p>
                  <span className="mono-micro method-tag">{st.tag}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="method-photos">
            <button
              type="button"
              className="doc-photo-btn"
              onClick={() =>
                onOpenLightbox(
                  [
                    { src: PROFILE.media.labDemo, caption: 'Laboratory Tour Exhibition: Microwave Waveguide & Horn Antenna Demo' },
                    { src: PROFILE.media.pkmCibatu, caption: 'PkM SMKN 1 Cibatu: Experimental Signal & Wave Workshop (31 TKJ Students)' },
                  ],
                  0
                )
              }
            >
              <img src={PROFILE.media.labDemo} alt="Laboratory Tour Exhibition microwave waveguide demo" loading="lazy" />
              <span className="doc-photo-pill">• {copy.photo1}</span>
            </button>

            <button
              type="button"
              className="doc-photo-btn"
              onClick={() =>
                onOpenLightbox(
                  [
                    { src: PROFILE.media.labDemo, caption: 'Laboratory Tour Exhibition: Microwave Waveguide & Horn Antenna Demo' },
                    { src: PROFILE.media.pkmCibatu, caption: 'PkM SMKN 1 Cibatu: Experimental Signal & Wave Workshop (31 TKJ Students)' },
                  ],
                  1
                )
              }
            >
              <img src={PROFILE.media.pkmCibatu} alt="PkM SMKN 1 Cibatu workshop session" loading="lazy" />
              <span className="doc-photo-pill">• {copy.photo2}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
