/**
 * Experience Component with Bilingual Support
 */
import { qs, esc } from '../utils/dom.js';
import { resolveAsset } from '../utils/assets.js';

export function renderExperience(experiences, ui, lang) {
  const uLang = ui[lang] || ui.en;

  const labelEl = qs('#experience-label');
  if (labelEl) labelEl.textContent = uLang.sections.experienceLabel;

  const titleEl = qs('#experience-title');
  if (titleEl) titleEl.textContent = uLang.sections.experienceTitle;

  const list = qs('#experience-list');
  if (!list) return;

  list.innerHTML = experiences.map((exp) => {
    const data = lang === 'id' ? exp.idLang : exp.en;
    const period = exp.period[lang] || exp.period.en;
    const category = exp.category[lang] || exp.category.en;
    const highlights = data.highlights || [];
    const hasImages = exp.images && exp.images.length > 0;

    return `
    <div class="exp-row">
      <div class="exp-left">
        <p class="exp-category">${esc(category)}</p>
        <h3 class="exp-role">${esc(data.role)}</h3>
        <p class="exp-org">${esc(data.organization)}</p>
        <p class="exp-period">${esc(period)}</p>
      </div>

      <div class="exp-right">
        <p class="exp-desc">${esc(data.description)}</p>

        ${highlights.length ? `
          <ul class="exp-highlights">
            ${highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
          </ul>` : ''}

        ${hasImages ? `
          <div class="exp-gallery">
            ${exp.images.map((img) => {
              const url = resolveAsset(img.src);
              const caption = img.caption[lang] || img.caption.en || `${data.role} · ${data.organization}`;
              return `
                <button type="button" class="doc-thumb-btn"
                        data-img-src="${esc(url)}" data-caption="${esc(caption)}"
                        title="Preview: ${esc(caption)}">
                  <img src="${esc(url)}" alt="${esc(caption)}" loading="lazy" />
                  <span class="doc-thumb-tag">${esc(uLang.actions.preview)}</span>
                </button>
              `;
            }).join('')}
          </div>` : ''}
      </div>
    </div>`;
  }).join('');
}
