import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

export function Preloader() {
  const { markAppReady } = useApp();
  const [alreadySeen] = useState(() => {
    try {
      return window.sessionStorage.getItem('preloader_seen') === '1';
    } catch {
      return false;
    }
  });
  const [removed, setRemoved] = useState(alreadySeen);
  const [curtainUp, setCurtainUp] = useState(false);
  const [fadingContent, setFadingContent] = useState(false);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (alreadySeen) {
      markAppReady();
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.style.overflow = 'hidden';

    const MIN_MS = reduced ? 60 : 160;
    const CAP_MS = 750;
    const startedAt = performance.now();

    let target = 0;
    let shown = 0;
    let done = false;
    let rafId = 0;

    const milestones: Promise<void>[] = [];
    const photo = document.getElementById('about-photo') as HTMLImageElement | null;
    if (photo && !photo.complete) {
      milestones.push(
        new Promise((resolve) => {
          photo.addEventListener('load', () => resolve(), { once: true });
          photo.addEventListener('error', () => resolve(), { once: true });
        })
      );
    }

    milestones.push(
      new Promise((resolve) => {
        if (document.readyState === 'complete') resolve();
        else window.addEventListener('load', () => resolve(), { once: true });
      })
    );

    const total = milestones.length;
    let settled = 0;

    milestones.forEach((m) => {
      Promise.resolve(m)
        .catch(() => {})
        .then(() => {
          settled += 1;
          target = settled / total;
        });
    });

    const forceTimer = window.setTimeout(() => {
      target = 1;
    }, CAP_MS);

    let stepTimer = 0;
    let finishTimer = 0;

    const reveal = () => {
      if (done) return;
      done = true;
      window.clearTimeout(forceTimer);
      setFadingContent(true);

      try {
        window.sessionStorage.setItem('preloader_seen', '1');
      } catch {
        // Ignore storage errors in restricted contexts
      }

      stepTimer = window.setTimeout(() => {
        setCurtainUp(true);
        document.body.style.overflow = '';
        markAppReady();

        finishTimer = window.setTimeout(() => {
          setRemoved(true);
        }, reduced ? 300 : 750);
      }, reduced ? 50 : 100);
    };

    const frame = () => {
      if (done) return;
      shown += (target - shown) * 0.18;
      if (target === 1 && 1 - shown < 0.01) shown = 1;

      const pct = Math.round(shown * 100);
      if (counterRef.current) {
        counterRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(Math.max(shown, 0), 1)})`;
      }

      const elapsed = performance.now() - startedAt;
      if (shown >= 1 && elapsed >= MIN_MS) {
        reveal();
        return;
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    const hardStopTimer = window.setTimeout(reveal, CAP_MS + 350);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(forceTimer);
      window.clearTimeout(stepTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(hardStopTimer);
      document.body.style.overflow = '';
    };
  }, [alreadySeen, markAppReady]);

  if (removed) return null;

  return (
    <div
      id="preloader"
      className={`preloader${curtainUp ? ' curtain-up' : ''}`}
      aria-hidden="true"
    >
      <div
        id="preloader-content"
        className={`preloader-inner${fadingContent ? ' is-fading' : ''}`}
      >
        <p className="preloader-title">{portfolioData.profile.name}</p>
        <p className="preloader-sub">Project Coordination · Frontend &amp; Full-Stack · Polinema</p>
        <div className="preloader-counter-row">
          <span className="preloader-label">Loading</span>
          <span ref={counterRef} id="preloader-counter" className="preloader-counter">
            00%
          </span>
        </div>
        <div className="preloader-track">
          <div ref={barRef} id="preloader-bar" className="preloader-bar" />
        </div>
      </div>
    </div>
  );
}
