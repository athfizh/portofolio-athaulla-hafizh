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
          {resumes.map((item) => (
            <div key={item.id} className="cv-card">
              <div className="cv-card-info">
                <p className="cv-card-title">{item.title[lang]}</p>
                <p className="cv-card-sub">{item.subtitle[lang]}</p>
              </div>
              <div className="cv-card-links">
                <a
                  href={item.links.en}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-lang-btn"
                >
                  EN (PDF) <ArrowIcon />
                </a>
                <a
                  href={item.links.id}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-lang-btn"
                >
                  ID (PDF) <ArrowIcon />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
