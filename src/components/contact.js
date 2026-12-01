/**
 * Contact block. Bilingual.
 */
import { qs, esc, ARROW } from '../utils/dom.js';

export function renderContact(profile, ui, lang) {
  const { email, social, resume } = profile;
  const uLang = ui[lang] || ui.en;
  const resumeHref = typeof resume === 'string' ? resume : (resume[lang] || resume.en);

  const heading = qs('#contact-heading');
  if (heading) {
    heading.textContent = uLang.sections.contactHeading;
    heading.setAttribute('data-reveal', '');
  }

  const tagline = qs('#contact-tagline');
  if (tagline) {
    tagline.textContent = uLang.sections.contactTagline;
    tagline.setAttribute('data-reveal', '');
    tagline.setAttribute('data-reveal-delay', '80');
  }

  const links = qs('#contact-links');
  if (links) {
    links.innerHTML = `
      <a href="mailto:${esc(email)}" class="contact-link">${esc(email)} ${ARROW}</a>
      <button type="button" class="btn-copy-email contact-copy" data-email="${esc(email)}"
              aria-label="${esc(uLang.actions.copyEmail)}">${esc(uLang.actions.copyEmail)}</button>
      <a href="${esc(social.linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-link">LinkedIn ${ARROW}</a>
      <a href="${esc(social.github)}" target="_blank" rel="noopener noreferrer" class="contact-link">GitHub ${ARROW}</a>
      ${social.instagram ? `<a href="${esc(social.instagram)}" target="_blank" rel="noopener noreferrer" class="contact-link">Instagram ${ARROW}</a>` : ''}
      ${resumeHref ? `<a href="${esc(resumeHref)}" target="_blank" rel="noopener noreferrer" class="contact-link">${esc(uLang.actions.cv)} ${ARROW}</a>` : ''}
    `;
  }
}
