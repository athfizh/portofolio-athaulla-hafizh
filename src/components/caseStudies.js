/**
 * Case studies: context, scope, approach, risks, results. Bilingual.
 */
import { qs, esc, ARROW } from '../utils/dom.js';

export function renderCaseStudies(caseStudies, ui, lang) {
  const uLang = ui[lang] || ui.en;

  const labelEl = qs('#case-label');
  if (labelEl) {
    labelEl.textContent = uLang.sections.caseLabel;
    labelEl.setAttribute('data-reveal', '');
  }

  const titleEl = qs('#case-title');
  if (titleEl) {
    titleEl.textContent = uLang.sections.caseTitle;
    titleEl.setAttribute('data-reveal', '');
    titleEl.setAttribute('data-reveal-delay', '60');
  }

  const list = qs('#case-list');
  if (!list) return;

  list.innerHTML = caseStudies.map((cs, index) => {
    const data = lang === 'id' ? cs.idLang : cs.en;
    const period = cs.period[lang] || cs.period.en;
    const role = cs.role[lang] || cs.role.en;
    const s = uLang.sections;

    const points = (heading, items, cls) => items && items.length ? `
      <div class="case-block">
        <p class="case-block-title">${esc(heading)}</p>
        <ul class="${cls}">
          ${items.map((i) => `<li>${esc(i)}</li>`).join('')}
        </ul>
      </div>` : '';

    return `
    <article class="case-card" data-reveal data-reveal-delay="${Math.min(index * 60, 120)}">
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

        ${points(s.approach, data.approach, 'case-points')}
        ${points(s.risks, data.risks, 'case-points case-points-risk')}
        ${points(s.results, data.results, 'case-points case-points-result')}
      </div>

      ${cs.link ? `
      <footer class="case-foot">
        <a href="${esc(cs.link)}" target="_blank" rel="noopener noreferrer" class="link-quiet" style="font-size:0.75rem;">
          ${esc(uLang.actions.viewLive)} ${ARROW}
        </a>
      </footer>` : ''}
    </article>`;
  }).join('');
}
