import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';

export function Contact() {
  const { lang, copyEmail } = useApp();
  const { email, social, resume } = portfolioData.profile;
  const uLang = portfolioData.ui[lang];

  const resumeHref = typeof resume === 'string' ? resume : resume[lang] || resume.en;

  return (
    <section id="contact">
      <div className="container-xl section">
        <div className="contact-grid">
          <div className="contact-main">
            <p className="eyebrow eyebrow-invert">Contact</p>
            <h2 id="contact-heading" className="contact-heading" data-reveal>
              {uLang.sections.contactHeading}
            </h2>
            <p id="contact-tagline" className="contact-tagline" data-reveal data-reveal-delay="80">
              {uLang.sections.contactTagline}
            </p>
          </div>

          <div id="contact-links" className="contact-links">
            <a href={`mailto:${email}`} className="contact-link">
              {email} <ArrowIcon />
            </a>
            <button
              type="button"
              onClick={() => copyEmail(email)}
              className="btn-copy-email contact-copy"
              aria-label={uLang.actions.copyEmail}
            >
              {uLang.actions.copyEmail}
            </button>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              LinkedIn <ArrowIcon />
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              GitHub <ArrowIcon />
            </a>
            {social.instagram && (
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                Instagram <ArrowIcon />
              </a>
            )}
            {resumeHref && (
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                {uLang.actions.cv} <ArrowIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
