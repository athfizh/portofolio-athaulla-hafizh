/**
 * Awards. Bilingual.
 */
import { qs, esc } from '../utils/dom.js';
import { resolveAsset } from '../utils/assets.js';

export function renderAwards(awards, ui, lang) {
  const uLang = ui[lang] || ui.en;

  const labelEl = qs('#awards-label');
  if (labelEl) {
    labelEl.textContent = uLang.sections.awardsLabel;
    labelEl.setAttribute('data-reveal', '');
  }

  const titleEl = qs('#awards-title');
  if (titleEl) {
    titleEl.textContent = uLang.sections.awardsTitle;
    titleEl.setAttribute('data-reveal', '');
    titleEl.setAttribute('data-reveal-delay', '60');
  }

  const list = qs('#awards-list');
  if (!list) return;

  list.innerHTML = awards.map((award, i) => {
    const data = lang === 'id' ? award.idLang : award.en;
    const date = award.date[lang] || award.date.en;
    const hasImages = award.images && award.images.length > 0;

    return `
    <div class="award-card" data-reveal data-reveal-delay="${i * 80}">
      <span class="award-badge">${esc(award.event)}</span>
      <h3 class="award-title">${esc(data.title)}</h3>
      <p class="award-meta">${esc(award.issuer)} &middot; ${esc(date)}</p>
      <p class="award-desc">${esc(data.description)}</p>

      ${hasImages ? `
        <div class="exp-gallery">
          ${award.images.map((img) => {
            const url = resolveAsset(img.src);
            const caption = img.caption[lang] || img.caption.en || `${data.title} (${award.event})`;
            return `
              <button type="button" class="doc-thumb-btn"
                      data-img-src="${esc(url)}" data-caption="${esc(caption)}"
                      aria-label="${esc(uLang.actions.preview)}: ${esc(caption)}"
                      title="${esc(uLang.actions.preview)}: ${esc(caption)}">
                <img src="${esc(url)}" alt="${esc(caption)}" width="132" height="84" loading="lazy" decoding="async" />
                <span class="doc-thumb-tag">${esc(uLang.actions.preview)}</span>
              </button>
            `;
          }).join('')}
        </div>` : ''}
    </div>`;
  }).join('');
}
