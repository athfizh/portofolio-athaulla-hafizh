/**
 * Impact Band Component with Bilingual Support
 */
import { qs, esc } from '../utils/dom.js';

export function renderImpact(impact, ui, lang) {
  const uLang = ui[lang] || ui.en;

  const labelEl = qs('#impact-label');
  if (labelEl) labelEl.textContent = uLang.sections.impactLabel;

  const titleEl = qs('#impact-title');
  if (titleEl) titleEl.textContent = uLang.sections.impactTitle;

  const list = qs('#impact-list');
  if (!list) return;

  const items = impact[lang] || impact.en;

  list.innerHTML = items.map((s) => `
    <div class="impact-cell">
      <p class="impact-value">${esc(s.value)}</p>
      <p class="impact-label-text">${esc(s.label)}</p>
    </div>
  `).join('');
}
