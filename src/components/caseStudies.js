/**
 * Case Studies Component with Bilingual Support
 * Layout: context, scope, approach, risks, results, reflection, artifacts.
 */
import { qs, esc, ARROW } from '../utils/dom.js';

export function renderCaseStudies(caseStudies, ui, lang) {
  const uLang = ui[lang] || ui.en;

  const labelEl = qs('#case-label');
  if (labelEl) labelEl.textContent = uLang.sections.caseLabel;

  const titleEl = qs('#case-title');
  if (titleEl) titleEl.textContent = uLang.sections.caseTitle;

  const list = qs('#case-list');
  if (!list) return;

  list.innerHTML = caseStudies.map((cs, index) => {
    const data = lang === 'id' ? cs.idLang : cs.en;
    const period = cs.period[lang] || cs.period.en;
    const role = cs.role[lang] || cs.role.en;
    const s = uLang.sections;

    const listBlock = (heading, items, cls) => items && items.length ? `
      <div class="case-block">
        <p class="case-block-title">${esc(heading)}</p>
        <ul class="${cls}">
          ${items.map((i) => `<li>${esc(i)}</li>`).join('')}
        </ul>
      </div>` : '';

    return `
    <article class="case-card">
      <header class="case-head">
        <span class="case-index">${String(index + 1).padStart(2, '0')}</span>
        <div>
          <h3 class="case-title">${esc(data.title)}</h3>
          <p class="case-meta">${esc(role)} &middot; ${esc(period)}</p>
        </div>
      </header>

      <div class="case-tags">
        ${cs.focus.map((f) => `<span class="tag-badge">${esc(f)}</span>`).join('')}
      </div>

      <div class="case-grid">
        <div class="case-block">
          <p class="case-block-title">${esc(s.context)}</p>
          <p class="case-text">${esc(data.context)}</p>
        </div>
        <div class="case-block">
          <p class="case-block-title">${esc(s.scope)}</p>
          <p class="case-text">${esc(data.scope)}</p>
        </div>

        ${listBlock(s.approach, data.approach, 'case-points')}
        ${listBlock(s.risks, data.risks, 'case-points case-points-risk')}
        ${listBlock(s.results, data.results, 'case-points case-points-result')}

        <div class="case-block case-block-wide">
          <p class="case-block-title">${esc(s.reflection)}</p>
          <p class="case-text case-text-muted">${esc(data.reflection)}</p>
        </div>
      </div>

      <footer class="case-foot">
        <div class="case-artifacts">
          <span class="case-artifacts-label">${esc(s.artifacts)}</span>
          ${cs.artifacts.map((a) => `<span class="tag-badge">${esc(a[lang] || a.en)}</span>`).join('')}
        </div>
        ${cs.link ? `
          <a href="${esc(cs.link)}" target="_blank" rel="noopener noreferrer" class="link-underline" style="font-size:0.75rem;">
            ${esc(uLang.actions.viewLive)} ${ARROW}
          </a>` : ''}
      </footer>
    </article>`;
  }).join('');
}
