/**
 * Capability matrix and certifications. Bilingual.
 * Planned credentials render as a separate, forward-looking block.
 */
import { qs, esc, ARROW } from '../utils/dom.js';

export function renderSkills(capabilities, certifications, ui, lang) {
  const uLang = ui[lang] || ui.en;

  const labelEl = qs('#skills-label');
  if (labelEl) {
    labelEl.textContent = uLang.sections.skillsLabel;
    labelEl.setAttribute('data-reveal', '');
  }

  const titleEl = qs('#skills-title');
  if (titleEl) {
    titleEl.textContent = uLang.sections.skillsTitle;
    titleEl.setAttribute('data-reveal', '');
    titleEl.setAttribute('data-reveal-delay', '60');
  }

  const certHeader = qs('#certifications-header');
  if (certHeader) certHeader.textContent = uLang.sections.certifications;

  const capList = qs('#capabilities-list');
  if (capList) {
    capList.innerHTML = capabilities.map((c, i) => {
      const area = c.area[lang] || c.area.en;
      return `
      <div class="capability-group" data-reveal data-reveal-delay="${i * 70}">
        <p class="capability-title">${esc(area)}</p>
        <div class="tag-row">
          ${c.items.map((item) => `<span class="tag-badge">${esc(item)}</span>`).join('')}
        </div>
      </div>`;
    }).join('');
  }

  const certList = qs('#certifications-list');
  if (!certList) return;

  const earned = certifications.filter((c) => c.status !== 'planned');
  const planned = certifications.filter((c) => c.status === 'planned');

  certList.innerHTML = `
    ${earned.map((cert) => `
      <div class="cert-row">
        <div>
          <p class="cert-title">${esc(cert.title)}</p>
          <p class="cert-meta">
            ${esc(cert.issuer)} &middot; ${esc(cert.year)}
            ${cert.credentialId ? ` &middot; <span class="cert-id">${esc(cert.credentialId)}</span>` : ''}
          </p>
        </div>
        ${cert.verify ? `
          <a href="${esc(cert.verify)}" target="_blank" rel="noopener noreferrer"
             class="link-quiet" style="font-size:0.6875rem;white-space:nowrap;flex-shrink:0;">
            ${esc(uLang.actions.verify)} ${ARROW}
          </a>` : ''}
      </div>
    `).join('')}

    ${planned.length ? `
      <p class="eyebrow" style="margin-top:1.75rem;margin-bottom:0.5rem;">${esc(uLang.sections.nextUp)}</p>
      ${planned.map((cert) => `
        <div class="cert-row cert-row-planned">
          <div>
            <p class="cert-title">${esc(cert.title)}</p>
            <p class="cert-meta">${esc(cert.issuer)} &middot; ${esc(cert.year)}</p>
          </div>
          <span class="cert-status">${esc(uLang.sections.inProgress)}</span>
        </div>
      `).join('')}
    ` : ''}
  `;
}
