import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';

export function CvModal() {
  const { cvOpen, closeCv, lang } = useApp();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevActiveRef = useRef<HTMLElement | null>(null);

  const uLang = portfolioData.ui[lang];
  const resumes = portfolioData.profile.resumes;
  const openActionLabel = lang === 'id' ? 'Buka Drive' : 'Open Drive';

  useEffect(() => {
    if (cvOpen) {
      prevActiveRef.current = document.activeElement as HTMLElement | null;
      window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    } else if (prevActiveRef.current && typeof prevActiveRef.current.focus === 'function') {
      prevActiveRef.current.focus();
      prevActiveRef.current = null;
    }
  }, [cvOpen]);

  useEffect(() => {
    if (!cvOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCv();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cvOpen, closeCv]);

  return (
    <div
      id="cv-backdrop"
      className={`cmd-backdrop${cvOpen ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      aria-hidden={!cvOpen}
    >
      <button
        type="button"
        className="modal-scrim-btn"
        tabIndex={-1}
        aria-hidden="true"
        onClick={closeCv}
      />
      <div className="cv-modal">
        <div className="cv-modal-head">
          <div>
            <p className="eyebrow cv-modal-kicker">Resume / CV</p>
            <h2 id="cv-modal-title" className="cv-modal-title">
              {uLang.actions.cvModalTitle}
            </h2>
            <p className="cv-modal-sub">{uLang.actions.cvModalSubtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            id="cv-modal-close"
            type="button"
            className="cv-modal-close"
            aria-label="Close CV dialog"
            onClick={closeCv}
          >
            ✕
          </button>
        </div>

        <div className="cv-modal-list">
          {resumes.map((item, idx) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-card-link"
              onClick={closeCv}
            >
              <div className="cv-card-left">
                <span className="cv-card-index">{String(idx + 1).padStart(2, '0')}</span>
                <div className="cv-card-info">
                  <p className="cv-card-title">{item.title[lang]}</p>
                  <p className="cv-card-sub">{item.subtitle[lang]}</p>
                </div>
              </div>

              <div className="cv-card-meta">
                <span className="tag-badge">{item.languagesLabel[lang]}</span>
                <span className="cv-card-cta">
                  {openActionLabel} <ArrowIcon />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
