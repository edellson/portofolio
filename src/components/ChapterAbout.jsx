import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

function AboutContourCanvas() {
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
      ctx.strokeStyle = 'rgba(109, 163, 255, 0.08)';
      ctx.lineWidth = 1;

      const cx = rect.width * 0.72;
      const cy = rect.height * 0.28;
      for (let i = 1; i <= 9; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, i * 64, i * 44, -0.22, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return <canvas ref={ref} className="about-contour-canvas" aria-hidden="true" />;
}

export function ChapterAbout({ copy }) {
  const cardRef = useRef(null);
  const [clock, setClock] = useState('--:--:-- WIB');
  const [activeDeck, setActiveDeck] = useState(0);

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

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll('.wb-card'));
    if (!cards.length) return;
    const onScroll = () => {
      let best = 0;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= 240) best = idx;
      });
      setActiveDeck(best);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHoloMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    el.style.setProperty('--pc-ry', `${((nx - 0.5) * 14).toFixed(2)}deg`);
    el.style.setProperty('--pc-rx', `${((0.5 - ny) * 14).toFixed(2)}deg`);
    el.style.setProperty('--pc-hx', `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty('--pc-hy', `${(ny * 100).toFixed(1)}%`);
  };

  const handleHoloLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--pc-ry', '0deg');
    el.style.setProperty('--pc-rx', '0deg');
  };

  return (
    <section id="about" className="chapter chapter--dark chapter--about">
      <AboutContourCanvas />

      <div className="wrap about-inner">
        {/* TOP FILE META */}
        <div className="about-topbar mono-micro">
          <span>{copy.topLeft}</span>
          <span>• {copy.topRight}</span>
        </div>

        {/* PERSONAL FILE HERO + 3D HOLOGRAPHIC 3:4 PORTRAIT CARD */}
        <div className="about-hero-grid">
          <div className="about-copy-col">
            <span className="about-vert mono-micro">{copy.vertLabel}</span>
            <div>
              <h2 className="about-h2">
                <span>{copy.h1Top}</span>
                <em className="about-serif">{copy.h1Serif}</em>
              </h2>
              <p className="about-sub">{copy.sub}</p>
              <p className="about-meta mono-micro">{copy.meta}</p>
            </div>
          </div>

          <div className="about-card-col">
            <div className="about-coords mono-micro">{PROFILE.coords}</div>

            <div
              ref={cardRef}
              className="holo-card"
              onPointerMove={handleHoloMove}
              onPointerLeave={handleHoloLeave}
            >
              <div className="holo-foil" aria-hidden="true" />
              <div className="holo-top mono-micro">
                <span className="holo-avail">
                  <i aria-hidden="true" />
                  {copy.avail}
                </span>
                <span>#{PROFILE.nim}</span>
              </div>

              <div className="holo-photo">
                <img
                  src={PROFILE.media.portraitColor}
                  alt="Studio portrait of Sahra Raditiya Fadillah"
                  width="896"
                  height="1200"
                  loading="lazy"
                />
              </div>

              <div className="holo-foot">
                <strong>{PROFILE.name}</strong>
                <span className="mono-micro">{copy.loc}</span>
              </div>
            </div>

            <div className="about-clock mono-micro">
              <span>{clock}</span>
              <span>LOCAL TIME</span>
            </div>
          </div>
        </div>

        {/* PROPORTIONAL CAREER & ACADEMIC METRO TIMELINE */}
        <div className="metro-section">
          <div className="metro-head">
            <span className="mono-micro mono-sky">{copy.timelineEyebrow}</span>
            <span className="metro-range-pill">{copy.timelineRange}</span>
          </div>

          <div className="metro-track" aria-hidden="true">
            <div className="metro-line" />
            <div className="metro-line-future" />
            {copy.stops.map((st) => (
              <span
                key={st.year}
                className={`metro-node ${st.active ? 'is-active' : ''}`}
                style={{ left: `${st.pos}%` }}
              />
            ))}
          </div>

          <div className="metro-cards">
            {copy.stops.map((st) => (
              <article key={st.year} className={`metro-stop ${st.active ? 'is-active' : ''}`}>
                <span className="metro-year">{st.year}</span>
                <h4>{st.title}</h4>
                <span className="metro-sub mono-micro">{st.sub}</span>
                <p>{st.desc}</p>
              </article>
            ))}
          </div>
        </div>

        {/* STICKY STACKING COLOR-CODED WORKBENCH DECK */}
        <div className="workshop-grid">
          <div className="workshop-sticky">
            <span className="mono-micro mono-sky">{copy.deckEyebrow}</span>
            <h3 className="workshop-h3">{copy.deckTitle}</h3>
            <div className="workshop-index">
              {copy.deckCards.map((c, idx) => (
                <button
                  key={c.num}
                  type="button"
                  className={`workshop-jump ${activeDeck === idx ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveDeck(idx);
                    document.getElementById(`wb-card-${c.num}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  <span>
                    {c.num} {c.title}
                  </span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <span className="mono-micro workshop-counter">
              0{activeDeck + 1} / 0{copy.deckCards.length}
            </span>
          </div>

          <div className="workshop-stack">
            {copy.deckCards.map((card, idx) => (
              <article
                key={card.num}
                id={`wb-card-${card.num}`}
                className={`wb-card wb-card--${card.theme}`}
                onMouseEnter={() => setActiveDeck(idx)}
              >
                <div className="wb-card-top mono-micro">
                  <span>{card.code}</span>
                  <span>0{idx + 1} / 03</span>
                </div>
                <h4>{card.title}</h4>
                <div className="wb-tool-grid">
                  {card.tools.map(([tool, desc]) => (
                    <div key={tool} className="wb-tool-cell">
                      <strong>{tool}</strong>
                      <span>{desc}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
