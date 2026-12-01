/**
 * Preloader: the displayed percentage eases toward the ratio of real load
 * milestones that have settled (hero image, window load). Capped at 2.2s.
 * The counter is a loading indicator, so it runs even when the visitor has
 * asked the system to reduce motion. Only the curtain is shortened there.
 */
import { qs } from '../utils/dom.js';

export function initPreloader() {
  const preloader = qs('#preloader');
  const counterEl = qs('#preloader-counter');
  const barEl     = qs('#preloader-bar');
  const contentEl = qs('#preloader-content');

  if (!preloader) return;

  const finish = () => {
    document.body.style.overflow = '';
    preloader.remove();
  };

  // Anything that should start after the curtain lifts listens for this.
  const signalReady = () => {
    document.documentElement.classList.add('app-ready');
    window.dispatchEvent(new CustomEvent('app:ready'));
  };

  // The counter is a loading indicator, not decoration, so it runs regardless
  // of the motion preference. Only the curtain slide is shortened there.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.body.style.overflow = 'hidden';

  const MIN_MS = 900;
  const CAP_MS = 2200;
  const startedAt = performance.now();

  let target = 0;
  let shown = 0;
  let done = false;

  const milestones = [];

  const photo = qs('#about-photo');
  if (photo && !photo.complete) {
    milestones.push(new Promise((resolve) => {
      photo.addEventListener('load', resolve, { once: true });
      photo.addEventListener('error', resolve, { once: true });
    }));
  }

  milestones.push(new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  }));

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

  const forceId = setTimeout(() => { target = 1; }, CAP_MS);

  function reveal() {
    if (done) return;
    done = true;
    clearTimeout(forceId);
    if (contentEl) {
      contentEl.style.transition = reduced
        ? 'opacity 0.18s linear'
        : 'opacity 0.35s ease, transform 0.35s ease';
      contentEl.style.opacity = '0';
      if (!reduced) contentEl.style.transform = 'translateY(-12px)';
    }
    setTimeout(() => {
      preloader.classList.add('curtain-up');
      document.body.style.overflow = '';
      signalReady();
      setTimeout(finish, reduced ? 350 : 850);
    }, reduced ? 60 : 120);
  }

  function frame() {
    if (done) return;

    shown += (target - shown) * 0.14;
    if (target === 1 && 1 - shown < 0.01) shown = 1;

    const pct = Math.round(shown * 100);
    if (counterEl) counterEl.textContent = `${String(pct).padStart(2, '0')}%`;
    if (barEl) barEl.style.width = `${shown * 100}%`;

    const elapsed = performance.now() - startedAt;
    if (shown >= 1 && elapsed >= MIN_MS) {
      reveal();
      return;
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
  // Hard stop: never leave the page behind the curtain if rAF is throttled.
  setTimeout(reveal, CAP_MS + 400);
}
