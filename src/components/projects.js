/**
 * Technical delivery evidence. Bilingual.
 */
import { qs, esc, ARROW } from '../utils/dom.js';
import { resolveAsset } from '../utils/assets.js';

export function renderProjects(projects, inProgress, ui, lang) {
  const uLang = ui[lang] || ui.en;

  const inProgressLabel = qs('#inprogress-label');
  if (inProgressLabel) {
    inProgressLabel.textContent = uLang.sections.inProgressWork;
  }

  const inProgressList = qs('#inprogress-list');
  if (inProgressList) {
    inProgressList.innerHTML = (inProgress || []).map((p) => {
      const data = lang === 'id' ? p.idLang : p.en;
      const status = p.status[lang] || p.status.en;
      return `
      <div class="inprogress-row">
        <div>
          <p class="evidence-title">${esc(p.title)} <span class="cert-meta" style="display:inline;">${esc(status)}</span></p>
          <p class="evidence-desc">${esc(data.description)}</p>
          <div class="evidence-tags">
            ${p.tech.map((t) => `<span class="tag-badge">${esc(t)}</span>`).join('')}
          </div>
        </div>
      </div>`;
    }).join('');
  }

  const labelEl = qs('#projects-label');
  if (labelEl) {
    labelEl.textContent = uLang.sections.projectsLabel;
  }

  const titleEl = qs('#projects-title');
  if (titleEl) {
    titleEl.textContent = uLang.sections.projectsTitle;
  }

  const list = qs('#projects-list');
  if (!list) return;

  list.innerHTML = projects.map((p, i) => {
    const data = lang === 'id' ? p.idLang : p.en;
    const status = p.status[lang] || p.status.en;
    const hasImages = p.images && p.images.length > 0;

    return `
    <div class="evidence-row" data-reveal data-reveal-delay="${Math.min(i * 50, 150)}">
      <div>
        <p class="evidence-title">${esc(p.title)} <span class="cert-meta" style="display:inline;">${esc(p.year)} &middot; ${esc(status)}</span></p>
        <p class="evidence-desc">${esc(data.description)}</p>
        <div class="evidence-tags">
          ${p.tech.map((t) => `<span class="tag-badge">${esc(t)}</span>`).join('')}
        </div>
        ${hasImages ? `
          <div class="exp-gallery">
            ${p.images.map((img) => {
              const url = resolveAsset(img.src);
              const caption = img.caption[lang] || img.caption.en || p.title;
              return `
                <button type="button" class="doc-thumb-btn doc-thumb-sm"
                        data-img-src="${esc(url)}" data-caption="${esc(caption)}"
                        aria-label="${esc(uLang.actions.preview)}: ${esc(caption)}"
                        title="${esc(uLang.actions.preview)}: ${esc(caption)}">
                  <img src="${esc(url)}" alt="${esc(caption)}" width="120" height="76" loading="lazy" decoding="async" />
                  <span class="doc-thumb-tag">${esc(uLang.actions.preview)}</span>
                </button>
              `;
            }).join('')}
          </div>` : ''}
      </div>

      <div class="evidence-links">
        ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener noreferrer" class="link-quiet" style="font-size:0.75rem;">${esc(uLang.actions.viewLive)} ${ARROW}</a>` : ''}
        ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="link-quiet" style="font-size:0.75rem;">${esc(uLang.actions.viewCode)} ${ARROW}</a>` : ''}
      </div>
    </div>`;
  }).join('');
}
