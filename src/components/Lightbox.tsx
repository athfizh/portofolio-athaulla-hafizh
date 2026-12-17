import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export function Lightbox() {
  const { lang, lightbox, closeLightbox } = useApp();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (lightbox.open) {
      prevActiveRef.current = document.activeElement as HTMLElement | null;
      window.setTimeout(() => closeBtnRef.current?.focus(), 0);
    } else if (prevActiveRef.current && typeof prevActiveRef.current.focus === 'function') {
      prevActiveRef.current.focus();
      prevActiveRef.current = null;
    }
  }, [lightbox.open]);

  useEffect(() => {
    if (!lightbox.open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox.open, closeLightbox]);

  return (
    <div
      id="lightbox-modal"
      className={`lightbox-modal${lightbox.open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'id' ? 'Pratinjau gambar' : 'Image preview'}
      aria-hidden={!lightbox.open}
    >
      <button
        type="button"
        className="modal-scrim-btn"
        tabIndex={-1}
        aria-hidden="true"
        onClick={closeLightbox}
      />
      <div className="lightbox-content-wrap">
        <button
          ref={closeBtnRef}
          id="lightbox-close"
          type="button"
          className="lightbox-close-btn"
          aria-label={lang === 'id' ? 'Tutup pratinjau' : 'Close modal'}
          onClick={closeLightbox}
        >
          ✕
        </button>
        {lightbox.src && (
          <img
            id="lightbox-img"
            className="lightbox-img-el"
            src={lightbox.src}
            alt={lightbox.caption || 'Documentation preview'}
          />
        )}
        <p id="lightbox-caption" className="lightbox-caption-el">
          {lightbox.caption}
        </p>
      </div>
    </div>
  );
}
