/**
 * Stat row under the hero. Bilingual.
 * Values count up once, starting only after the preloader curtain lifts,
 * so the motion is actually visible instead of happening behind the cover.
 */
import { qs, qsa, esc } from '../utils/dom.js';

const NUMERIC = /^(\d+)([.,]\d+)?(\+)?$/;
const DURATION = 1600;

function isReady() {
  return document.documentElement.classList.contains('app-ready');
}

function whenReady(fn) {
  if (isReady()) { fn(); return; }
  window.addEventListener('app:ready', fn, { once: true });
}

function animate(el) {
  if (el.dataset.counted === '1') return;

  const raw = el.dataset.count || '';
  const m = raw.match(NUMERIC);
  if (!m) return;

  el.dataset.counted = '1';

  // "3.86" is the number 3.86 shown with 2 decimals, not the number 3.
  const target = Number(m[1] + (m[2] || '').replace(',', '.'));
  const places = m[2] ? m[2].length - 1 : 0;
  const decSep = m[2] ? m[2][0] : '.';
  const plus = m[3] || '';
  const start = performance.now();

  const render = (value) => {
    el.textContent = places
      ? value.toFixed(places).replace('.', decSep) + plus
      : String(Math.round(value)) + plus;
  };

  render(0);

  const tick = (now) => {
    const t = Math.min((now - start) / DURATION, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    render(target * eased);
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = raw;
  };
  requestAnimationFrame(tick);
}

function initCountUp(root) {
  const nodes = qsa('[data-count]', root);
  if (!nodes.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    nodes.forEach((el) => { el.dataset.counted = '1'; });
    return;
  }

  if (!('IntersectionObserver' in window)) {
    whenReady(() => nodes.forEach(animate));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      whenReady(() => animate(entry.target));
    });
  }, { threshold: 0.35 });

  nodes.forEach((el) => io.observe(el));
}

export function renderImpact(impact, ui, lang) {
  const list = qs('#impact-list');
  if (!list) return;

  const items = impact[lang] || impact.en;

  list.innerHTML = items.map((s, i) => `
    <div class="stat-cell" data-reveal data-reveal-delay="${i * 70}">
      <p class="stat-value" data-count="${esc(s.value)}">${esc(s.value)}</p>
      <p class="stat-label">${esc(s.label)}</p>
    </div>
  `).join('');

  initCountUp(list);
}
