import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useBrailleScramble } from '../utils/assets';

function HeroFiberCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0.5, y: 0.5 };
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(300, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.y = (e.clientY - rect.top) / Math.max(1, rect.height);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const ribbons = 11;
      const step = w > 900 ? 18 : 24;

      for (let r = 0; r < ribbons; r++) {
        const normR = r / (ribbons - 1);
        const baseY = h * (0.24 + normR * 0.54);
        const isCobalt = r === 4 || r === 6;

        for (let x = 0; x <= w; x += step) {
          const u = x / w;
          const wave =
            Math.sin(u * Math.PI * 3.4 + t * 0.9 + r * 0.38) * (24 + r * 2.5) +
            Math.cos(u * Math.PI * 1.9 - t * 0.65 + (pointer.x - 0.5) * 2.2) * 18;
          const y = baseY + wave + (pointer.y - 0.5) * 26 * (normR - 0.5);

          ctx.fillStyle = isCobalt
            ? `rgba(15, 60, 201, ${(0.22 + Math.sin(u * Math.PI) * 0.22).toFixed(3)})`
            : `rgba(11, 15, 23, ${(0.08 + Math.sin(u * Math.PI) * 0.1).toFixed(3)})`;

          ctx.beginPath();
          ctx.arc(x, y, isCobalt ? 1.7 : 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced) {
        t += 0.014;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="home-fiber-canvas" aria-hidden="true" />;
}

export function ChapterHome({ copy, lang, onJumpChapter }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [bootDone, setBootDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  });
  const [typedLen, setTypedLen] = useState(0);

  useEffect(() => {
    if (bootDone) return;
    const text = copy.bootLine;
    let i = 0;
    const typer = window.setInterval(() => {
      i += 1;
      setTypedLen(i);
      if (i >= text.length) {
        window.clearInterval(typer);
        window.setTimeout(() => setBootDone(true), 340);
      }
    }, 36);
    return () => window.clearInterval(typer);
  }, [bootDone, copy.bootLine]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % copy.roles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [copy.roles.length]);

  const activeRole = copy.roles[roleIdx] ?? copy.roles[0];
  const scrambledRole = useBrailleScramble(activeRole, `${lang}-${roleIdx}`, 520);
  const cvHref = lang === 'id' ? PROFILE.downloads.cvId : PROFILE.downloads.cvEn;

  return (
    <section id="home" className="chapter chapter--home">
      {/* CRISP TYPEWRITER BOOT INTRO */}
      {!bootDone && (
        <div
          className="home-boot"
          role="presentation"
          onClick={() => setBootDone(true)}
        >
          <div className="home-boot-inner">
            <span className="home-boot-text">
              {copy.bootLine.slice(0, typedLen)}
              <span className="boot-caret" aria-hidden="true" />
            </span>
            <span className="home-boot-rule" aria-hidden="true" />
          </div>
        </div>
      )}

      <HeroFiberCanvas />

      <div className={`home-stage ${bootDone ? 'is-ready' : ''}`}>
        {/* TOP TELEMETRY STRIP */}
        <div className="home-meta-row">
          <span className="mono-micro">{copy.topLeft}</span>
          <span className="mono-micro home-loc-pill">
            <span className="pulse-dot" aria-hidden="true" />
            {copy.topRight}
          </span>
        </div>

        {/* 4-LAYER PORTRAIT DEPTH SANDWICH */}
        <div className="hero-sandwich">
          <h1 className="sandwich-title sandwich-title--solid" aria-label={PROFILE.name}>
            <span>SAHRA</span>
            <span>RADITIYA</span>
          </h1>

          <div className="sandwich-portrait">
            <img
              src={PROFILE.media.portraitCutout}
              alt="Editorial monochrome cutout portrait of Sahra Raditiya Fadillah"
              width="896"
              height="1200"
              fetchPriority="high"
            />
          </div>

          <div className="sandwich-title sandwich-title--outline" aria-hidden="true">
            <span>SAHRA</span>
            <span>RADITIYA</span>
          </div>
        </div>

        {/* BOTTOM SPLIT: BRAILLE-SCRAMBLING ROLE + POSITIONING & CTAS */}
        <div className="home-foot-split">
          <div className="home-role-lockup">
            <span className="role-primary">{copy.roleBase}</span>
            <span className="role-scramble" aria-live="polite">
              {scrambledRole}
            </span>
          </div>

          <div className="home-pitch-col">
            <p className="home-pitch">{copy.pitch}</p>
            <div className="home-cta-row">
              <button
                type="button"
                className="btn-solid-dark"
                onClick={() => onJumpChapter('work')}
              >
                {copy.ctaPrimary}
              </button>
              <a href={cvHref} download className="btn-underline">
                {copy.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
