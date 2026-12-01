/**
 * Contact Component with Bilingual Support
 */
import { qs, esc, ARROW } from '../utils/dom.js';

export function renderContact(profile, ui, lang) {
  const { email, social, resume } = profile;
  const uLang = ui[lang] || ui.en;
  const resumeHref = typeof resume === 'string' ? resume : (resume[lang] || resume.en);

  const heading = qs('#contact-heading');
  if (heading) heading.textContent = uLang.sections.contactHeading;

  const tagline = qs('#contact-tagline');
  if (tagline) tagline.textContent = uLang.sections.contactTagline;

  const links = qs('#contact-links');
  if (links) {
    links.innerHTML = `
      <div class="contact-email-row">
        <a href="mailto:${esc(email)}" class="link-underline contact-link">
          ${esc(email)} ${ARROW}
        </a>
        <button type="button" class="btn-copy-email contact-copy" data-email="${esc(email)}"
                aria-label="${esc(uLang.actions.copyEmail)}" title="Copy email address">
          ${esc(uLang.actions.copyEmail)}
        </button>
      </div>
      <a href="${esc(social.linkedin)}" target="_blank" rel="noopener noreferrer"
         class="link-underline contact-link">LinkedIn ${ARROW}</a>
      <a href="${esc(social.github)}" target="_blank" rel="noopener noreferrer"
         class="link-underline contact-link">GitHub ${ARROW}</a>
      ${social.instagram ? `
      <a href="${esc(social.instagram)}" target="_blank" rel="noopener noreferrer"
         class="link-underline contact-link">Instagram ${ARROW}</a>` : ''}
      ${resumeHref ? `
      <a href="${esc(resumeHref)}" target="_blank" rel="noopener noreferrer"
         class="link-underline contact-link">${esc(uLang.actions.cv)} ${ARROW}</a>` : ''}
    `;
  }
}
