/**
 * Stat row under the hero. Bilingual.
 */
import { qs, esc } from '../utils/dom.js';

export function renderImpact(impact, ui, lang) {
  const list = qs('#impact-list');
  if (!list) return;

  const items = impact[lang] || impact.en;

  list.innerHTML = items.map((s, i) => `
    <div class="stat-cell" data-reveal data-reveal-delay="${i * 70}">
      <p class="stat-value">${esc(s.value)}</p>
      <p class="stat-label">${esc(s.label)}</p>
    </div>
  `).join('');
}
