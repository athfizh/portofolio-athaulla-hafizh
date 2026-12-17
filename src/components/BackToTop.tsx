import { useApp } from '../context/AppContext';
import { smoothScrollToTop } from '../hooks/useScrollSpy';

export function BackToTop({ visible }: { visible: boolean }) {
  const { lang } = useApp();
  return (
    <button
      id="back-to-top"
      type="button"
      onClick={() => smoothScrollToTop(850)}
      className={`btn-back-to-top${visible ? ' visible' : ''}`}
      aria-label={lang === 'id' ? 'Kembali ke atas' : 'Scroll back to top'}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  );
}
