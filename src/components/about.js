/**
 * Hero, delivery panel, and profile block. Bilingual.
 */
import { qs, esc, ARROW } from '../utils/dom.js';
import { resolveAsset } from '../utils/assets.js';

function heroTitle(lang) {
  const lines = lang === 'id'
    ? ['Saya rencanakan.', 'Lalu saya pastikan terkirim.']
    : ['I plan the work.', 'Then I check it shipped.'];

  return lines
    .map((line, i) => `
      <span class="hero-line">
        <span${i === 1 ? ' class="dim"' : ''}>${esc(line)}</span>
      </span>`)
    .join('');
}

export function renderAbout({ profile, about, panel, languages, ui, lang }) {
  const pLang = profile[lang] || profile.en;
  const aLang = about[lang] || about.en;
  const uLang = ui[lang] || ui.en;
  const panelData = (panel && (panel[lang] || panel.en)) || null;

  const { name, photo, resume, social, email } = profile;
  const resumeHref = typeof resume === 'string' ? resume : (resume[lang] || resume.en);
  const { role, availability } = pLang;
  const { bio, philosophyTranslation, currentFocus, education } = aLang;

  /* ── Hero copy ───────────────────────────────────────────── */
  const content = qs('#about-content');
  if (content) {
    content.innerHTML = `
      <p class="hero-kicker" data-reveal>
        <span class="dot"></span>
        <span>${esc(role)}</span>
      </p>

      <h1 class="hero-title" data-reveal data-reveal-delay="80">${heroTitle(lang)}</h1>

      <p class="hero-lede" data-reveal data-reveal-delay="160">${esc(pLang.tagline)}</p>

      <div class="hero-actions" data-reveal data-reveal-delay="240">
        ${resumeHref ? `
          <a href="${esc(resumeHref)}" target="_blank" rel="noopener noreferrer" class="btn-solid">
            ${esc(uLang.actions.cv)} ${ARROW}
          </a>` : ''}
        <a href="#case-studies" class="link-quiet">${esc(uLang.sections.caseLabel)} ${ARROW}</a>
        <a href="mailto:${esc(email)}" class="link-quiet">${esc(email)}</a>
      </div>

      <p class="hero-status" data-reveal data-reveal-delay="320">${esc(availability)}</p>
    `;
  }

  /* ── Delivery panel ──────────────────────────────────────── */
  const panelEl = qs('#about-panel');
  if (panelEl && panelData) {
    panelEl.innerHTML = `
      <div class="panel-head">
        <span class="panel-title">${esc(panelData.title)}</span>
        <span class="panel-status">${esc(panelData.status)}</span>
      </div>
      <div class="panel-body">
        ${panelData.rows.map((r, i) => `
          <div class="panel-row" data-panel-row style="--row:${i}">
            <span class="panel-key">${esc(r.key)}</span>
            <span class="panel-val">${esc(r.val)}</span>
          </div>
        `).join('')}
      </div>
      ${panelData.foot ? `<div class="panel-foot">${esc(panelData.foot)}</div>` : ''}
    `;
  }

  /* ── Photo ───────────────────────────────────────────────── */
  const photoImg = qs('#about-photo');
  if (photoImg) {
    photoImg.src = resolveAsset(photo);
    photoImg.alt = name;
  }

  const caption = qs('#about-photo-caption');
  if (caption) caption.textContent = '';

  /* ── Bio block ───────────────────────────────────────────── */
  const bioEl = qs('#about-bio');
  if (!bioEl) return;

  const socialLinks = [
    { label: 'LinkedIn',  href: social.linkedin },
    { label: 'GitHub',    href: social.github },
    { label: 'Instagram', href: social.instagram },
  ].filter((l) => l.href);

  bioEl.innerHTML = `
    <div class="bio-paragraphs" data-reveal>
      ${bio.map((p) => `<p>${esc(p)}</p>`).join('')}
    </div>

    <div data-reveal data-reveal-delay="60">
      <p class="philosophy">&ldquo;${esc(about.philosophy)}&rdquo;</p>
      <p class="philosophy-note">${esc(philosophyTranslation)}</p>
    </div>

    <div class="meta-grid" data-reveal data-reveal-delay="120">
      <div>
        <p class="meta-label">${esc(uLang.sections.education)}</p>
        <p class="meta-strong">${esc(education.institution)}</p>
        <p class="meta-line">${esc(education.degree)}</p>
        <p class="meta-sub">${esc(uLang.sections.gpa)} ${esc(education.gpa)} &middot; ${esc(education.period)}</p>
      </div>

      <div>
        <p class="meta-label">${esc(uLang.sections.currently)}</p>
        <ul class="meta-list">
          ${currentFocus.map((f) => `<li>${esc(f)}</li>`).join('')}
        </ul>
      </div>

      <div>
        <p class="meta-label">${esc(uLang.sections.languages)}</p>
        ${(languages || []).map((l) => `
          <div class="lang-row">
            <span>${esc(l.name[lang] || l.name.en)}</span>
            <span>${esc(l.level[lang] || l.level.en)}</span>
          </div>
        `).join('')}
        <div class="lang-row" style="margin-top:0.5rem;">
          <span>${esc(uLang.actions.copyEmail)}</span>
          <button type="button" class="btn-copy-email link-quiet" data-email="${esc(email)}"
                  style="background:none;border:0;border-bottom:1px solid var(--rule);padding:0;font-size:0.75rem;cursor:pointer;color:var(--ink);">
            ${esc(email)}
          </button>
        </div>
      </div>
    </div>

    <div class="hero-actions" data-reveal data-reveal-delay="180">
      ${socialLinks.map((l) => `
        <a href="${esc(l.href)}" target="_blank" rel="noopener noreferrer" class="link-quiet">
          ${esc(l.label)} ${ARROW}
        </a>
      `).join('')}
    </div>
  `;
}
