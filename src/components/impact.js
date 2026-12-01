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

function animate(el, duration = DURATION) {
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
  let finished = false;

  const render = (value) => {
    el.textContent = places
      ? value.toFixed(places).replace('.', decSep) + plus
      : String(Math.round(value)) + plus;
  };

  const settle = () => {
    if (finished) return;
    finished = true;
    el.textContent = raw;
  };

  render(0);

  const tick = (now) => {
    if (finished) return;
    // Clamp both ends: an rAF timestamp can be earlier than the start time we
    // captured, which would make the eased value negative.
    const t = Math.min(Math.max((now - start) / duration, 0), 1);
    const eased = 1 - Math.pow(1 - t, 3);
    render(target * eased);
    if (t < 1) requestAnimationFrame(tick);
    else settle();
  };
  requestAnimationFrame(tick);

  // Safety net: if frames are throttled (background tab, battery saver), the
  // number still lands on its real value instead of sitting at zero.
  setTimeout(settle, duration + 200);
}

function initCountUp(root) {
  const nodes = qsa('[data-count]', root);
  if (!nodes.length) return;

  // Count-up is a number change, not movement, so it runs either way.
  // Reduced motion only makes it quicker.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = reduced ? 600 : DURATION;

  const run = () => whenReady(() => nodes.forEach((el) => animate(el, duration)));

  if (!('IntersectionObserver' in window)) {
    run();
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      whenReady(() => animate(entry.target, duration));
    });
  }, { threshold: 0.35 });

  nodes.forEach((el) => io.observe(el));

  // Observers do not always fire for elements already on screen, and a
  // throttled tab can skip the first callback. Run the animation anyway if
  // nothing has started shortly after the page becomes interactive.
  whenReady(() => setTimeout(() => {
    if (nodes.some((el) => el.dataset.counted !== '1')) run();
  }, 900));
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
