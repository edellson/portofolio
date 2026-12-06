import { useEffect, useState } from 'react';

export function asset(relPath) {
  const clean = String(relPath || '').replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base}${clean}`;
}

const BRAILLE_GLYPHS = '⠁⠂⠃⠄⠅⠆⠇⠈⠉⠊⠋⠌⠍⠎⠏⠐⠑⠒⠓⠔⠕⠖⠗⠘⠙⠚⠛⠜⠝⠞⠟⠠⠡⠢⠣⠤⠥⠦⠧';

export function useBrailleScramble(targetText, triggerKey, durationMs = 460) {
  const [display, setDisplay] = useState(targetText);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(targetText);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const len = targetText.length;

    const frame = (now) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const revealed = Math.floor(progress * len);
      let out = '';
      for (let i = 0; i < len; i++) {
        const ch = targetText[i];
        if (ch === ' ' || ch === '/' || ch === '·' || i < revealed) {
          out += ch;
        } else {
          out += BRAILLE_GLYPHS[(i * 7 + Math.floor(now / 36)) % BRAILLE_GLYPHS.length];
        }
      }
      setDisplay(out);
      if (progress < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setDisplay(targetText);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [targetText, triggerKey, durationMs]);

  return display;
}
