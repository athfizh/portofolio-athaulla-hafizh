/**
 * Footer with live WIB clock. Bilingual.
 */
import { qs } from '../utils/dom.js';

let clockInterval = null;

export function renderFooter(year, ui, lang) {
  const uLang = ui[lang] || ui.en;

  const subEl = qs('#footer-subtext');
  if (subEl) {
    subEl.textContent = lang === 'id'
      ? 'Koordinasi Proyek · Polinema'
      : 'Project Coordination · Polinema';
  }

  const rightEl = qs('#footer-right-text');
  if (rightEl) rightEl.textContent = `© ${year} · ${uLang.actions.allRights}`;

  const timeEl = qs('#footer-live-time');
  if (!timeEl) return;

  function updateClock() {
    try {
      const timeString = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(new Date());
      timeEl.textContent = `Malang · ${timeString} WIB`;
    } catch {
      timeEl.textContent = 'Malang · WIB';
    }
  }

  if (clockInterval) clearInterval(clockInterval);
  updateClock();
  clockInterval = setInterval(updateClock, 1000);
}
