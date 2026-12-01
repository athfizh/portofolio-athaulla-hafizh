/**
 * Theme Manager (Warm Paper / Obsidian Charcoal)
 */
import { qs } from './dom.js';
import { showToast } from './clipboard.js';

function syncThemeColor(theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#121210' : '#F6F4EF');
}

export function applyTheme(theme, showFeedback = false) {
  const icon = qs('#theme-icon');
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (icon) {
      icon.innerHTML = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;
    }
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (icon) {
      icon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
    }
  }
  localStorage.setItem('theme', theme);
  syncThemeColor(theme);
  if (showFeedback) {
    showToast(theme === 'dark' ? 'Dark theme enabled' : 'Light theme enabled', '🌓');
  }
}

export function toggleTheme(showFeedback = true) {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  applyTheme(isDark ? 'light' : 'dark', showFeedback);
}

export function initThemeToggle() {
  const btn = qs('#theme-toggle-btn');
  if (!btn) return;

  const savedTheme = localStorage.getItem('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemDark ? 'dark' : 'light');

  applyTheme(initialTheme, false);

  btn.addEventListener('click', () => {
    toggleTheme(true);
  });
}
