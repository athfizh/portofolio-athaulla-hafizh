/**
 * About Component with Bilingual Support
 */
import { qs, esc, ARROW } from '../utils/dom.js';
import { resolveAsset } from '../utils/assets.js';

export function renderAbout({ profile, about, languages, ui, lang }) {
  const pLang = profile[lang] || profile.en;
  const aLang = about[lang] || about.en;
  const uLang = ui[lang] || ui.en;

  const { name, photo, resume, social, email } = profile;
  const resumeHref = typeof resume === 'string' ? resume : (resume[lang] || resume.en);
  const { role, availability } = pLang;
  const { bio, philosophyTranslation, currentFocus, education } = aLang;

  const photoImg = qs('#about-photo');
  if (photoImg) {
    photoImg.src = resolveAsset(photo);
    photoImg.alt = name;
  }

  const content = qs('#about-content');
  if (!content) return;

  const socialLinks = [
    { label: 'LinkedIn',  href: social.linkedin,  external: true },
    { label: 'GitHub',    href: social.github,    external: true },
    { label: 'Instagram', href: social.instagram, external: true },
  ].filter((l) => l.href);

  const langItems = (languages || []).map((l) => {
    const langName = l.name[lang] || l.name.en;
    const level = l.level[lang] || l.level.en;
    return `<li><span>${esc(langName)}</span> <span class="about-lang-level">${esc(level)}</span></li>`;
  }).join('');

  content.innerHTML = `
    <div>
      ${availability ? `
        <div class="status-pill">
          <span class="status-dot"></span>
          <span>${esc(availability)}</span>
        </div>` : ''}

      <h1 class="about-name">${esc(name)}</h1>
      <p class="about-role">${esc(role)}</p>
      <p class="about-tagline">${esc(pLang.tagline)}</p>

      <div class="about-actions">
        ${resumeHref ? `
          <a href="${esc(resumeHref)}" target="_blank" rel="noopener noreferrer" class="btn-solid">
            ${esc(uLang.actions.cv)} ${ARROW}
          </a>` : ''}

        ${socialLinks.map((l) => `
          <a href="${esc(l.href)}" ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
             class="link-underline" style="font-size:0.8125rem;">
            ${esc(l.label)} ${ARROW}
          </a>
        `).join('')}

        <button type="button" class="btn-copy-email link-underline" data-email="${esc(email)}"
                style="background:none;border:none;padding:0;font-size:0.8125rem;color:var(--charcoal);cursor:pointer;display:inline-flex;align-items:center;"
                title="Copy email address">
          ${esc(uLang.actions.copyEmail)} ${ARROW}
        </button>
      </div>
    </div>

    <hr class="rule">

    <div>
      <blockquote class="about-quote">&ldquo;${esc(about.philosophy)}&rdquo;</blockquote>
      <p class="about-quote-note">${esc(philosophyTranslation)}</p>
    </div>

    <div class="about-bio">
      ${bio.map((p) => `<p>${esc(p)}</p>`).join('')}
    </div>

    <hr class="rule">

    <div class="about-mini-grid">
      <div>
        <p class="meta-tag">${esc(uLang.sections.education)}</p>
        <p class="about-edu-inst">${esc(education.institution)}</p>
        <p class="about-edu-degree">${esc(education.degree)}</p>
        <p class="about-edu-meta">${esc(uLang.sections.gpa)} ${esc(education.gpa)} &middot; ${esc(education.period)}</p>
      </div>

      <div>
        <p class="meta-tag">${esc(uLang.sections.currently)}</p>
        <ul class="about-bullets">
          ${currentFocus.map((f) => `<li>${esc(f)}</li>`).join('')}
        </ul>
      </div>

      ${langItems ? `
      <div>
        <p class="meta-tag">${esc(uLang.sections.languages)}</p>
        <ul class="about-langs">${langItems}</ul>
      </div>` : ''}
    </div>
  `;
}
