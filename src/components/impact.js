/**
 * Stat row under the hero. Bilingual.
 */
import { qs, qsa, esc } from '../utils/dom.js';

const NUMERIC = /^(\d+)([.,]\d+)?(\+)?$/;

function initCountUp(root) {
  const nodes = qsa('[data-count]', root);
  if (!nodes.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  const animate = (el) => {
    const raw = el.dataset.count || '';
    const m = raw.match(NUMERIC);
    if (!m) return;

    const whole = Number(m[1]);
    const decSep = m[2] ? m[2][0] : '';
    const dec = m[2] ? m[2].slice(1) : '';
    const plus = m[3] || '';
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = whole * eased;
      el.textContent = dec
        ? value.toFixed(dec.length).replace('.', decSep) + plus
        : String(Math.round(value)) + plus;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animate(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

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
