/**
 * Footer with live WIB clock. Bilingual.
 */
import { qs } from '../utils/dom.js';

let clockInterval = null;

export function renderFooter(profile, lang) {
  const subEl = qs('#footer-subtext');
  if (subEl) {
    subEl.textContent = lang === 'id'
      ? 'Koordinasi Proyek · Polinema'
      : 'Project Coordination · Polinema';
  }

  const emailEl = qs('#footer-email');
  if (emailEl && profile?.email) {
    emailEl.href = `mailto:${profile.email}`;
    emailEl.textContent = profile.email;
  }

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
      timeEl.textContent = `${timeString} WIB`;
    } catch {
      timeEl.textContent = 'WIB';
    }
  }

  if (clockInterval) clearInterval(clockInterval);
  updateClock();
  clockInterval = setInterval(updateClock, 1000);
}
