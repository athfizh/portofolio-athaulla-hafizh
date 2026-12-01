/**
 * Scroll behaviour: back-to-top, scroll progress, and staged reveal.
 * Reveal is progressive enhancement: content stays visible without JS.
 */
import { qs, qsa } from './dom.js';

export function smoothScrollToTop(duration = 850) {
  const startPosition = window.pageYOffset || document.documentElement.scrollTop;
  if (startPosition === 0) return;

  let startTime = null;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function step(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = easeInOutCubic(progress);

    window.scrollTo(0, startPosition * (1 - ease));

    if (timeElapsed < duration) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}

export function initBackToTop() {
  const btn = qs('#back-to-top');
  if (!btn) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        btn.classList.toggle('visible', window.scrollY > 350);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    smoothScrollToTop(850);
  });
}

export function initScrollProgress() {
  const bar = qs('#scroll-progress span');
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    bar.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', update, { passive: true });
  update();
}

/* ─── Reveal ────────────────────────────────────────────────── */

function reveal(el) {
  const delay = Number(el.dataset.revealDelay || 0);
  if (delay) el.style.transitionDelay = `${delay}ms`;
  el.classList.add('is-visible');
}

/**
 * True when the element has entered the viewport, measured directly.
 * The reveal starts from this instead of relying only on IntersectionObserver,
 * because anything already on screen when the preloader lifts must animate
 * after the curtain, not behind it.
 */
function isInView(el) {
  const rect = el.getBoundingClientRect();
  const height = window.innerHeight || document.documentElement.clientHeight;
  return rect.bottom > 0 && rect.top < height * 0.92;
}

function whenAppReady(fn) {
  if (document.documentElement.classList.contains('app-ready')) { fn(); return; }
  window.addEventListener('app:ready', fn, { once: true });
}

/**
 * Reveals what is on screen now, and hands the rest to an observer.
 * Falls back to revealing everything if the observer is unavailable.
 */
function startReveal(targets) {
  const pending = [];

  targets.forEach((el) => {
    if (el.classList.contains('is-visible')) return;
    if (isInView(el)) reveal(el);
    else pending.push(el);
  });

  // Nothing below the fold: done.
  if (!pending.length) return;

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    pending.forEach((el) => io.observe(el));
  }

  // Guarantee: never leave content invisible if the observer is throttled,
  // unsupported, or simply does not fire. Everything is revealed by the time
  // the visitor can scroll to it.
  const safety = () => {
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
      if (isInView(el) || window.scrollY > 0) reveal(el);
    });
  };
  window.addEventListener('scroll', safety, { passive: true });
  setTimeout(safety, 1200);
  setTimeout(() => {
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(reveal);
  }, 4000);
}

export function initScrollReveal() {
  const targets = qsa('[data-reveal]');
  if (!targets.length) return;

  // Reveal runs regardless of the motion preference. The CSS shortens it to a
  // plain fade there, so the page still has an entrance instead of appearing dead.
  document.documentElement.classList.add('reveal-ready');

  whenAppReady(() => {
    // Let the curtain clear the top of the viewport before the first reveal.
    setTimeout(() => startReveal(targets), 140);
  });
}

/**
 * Re-runs for nodes rebuilt on a language switch, so they get the same
 * staged entrance instead of appearing abruptly.
 */
export function refreshReveal() {
  const targets = qsa('[data-reveal]:not(.is-visible)');
  if (!targets.length) return;

  whenAppReady(() => startReveal(targets));
}
