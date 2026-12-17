import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  scrolled: boolean;
  progress: number;
  activeSection: string;
}

export function Navbar({ scrolled, progress, activeSection }: NavbarProps) {
  const { lang, toggleLang, theme, toggleTheme, openCmd } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = portfolioData.ui[lang]?.nav || portfolioData.ui.en.nav;

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header id="navbar" className={scrolled ? 'scrolled' : undefined}>
      <div className="container-xl nav-inner">
        <a id="nav-logo" href="#about" className="nav-logo">
          {portfolioData.profile.name}
        </a>

        <div className="nav-right">
          <nav id="nav-desktop" className="nav-desktop" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-item${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-tools">
            <button
              id="lang-toggle-btn"
              type="button"
              onClick={toggleLang}
              className="tool-btn tool-btn-text"
              aria-label={lang === 'id' ? 'EN / ID Ganti Bahasa' : 'EN / ID Switch Language'}
              title={lang === 'id' ? 'Ganti Bahasa (EN / ID)' : 'Switch Language (EN / ID)'}
            >
              <span className={lang === 'en' ? 'lang-active' : 'lang-inactive'}>EN</span>
              <span className="tool-sep">/</span>
              <span className={lang === 'id' ? 'lang-active' : 'lang-inactive'}>ID</span>
            </button>

            <button
              id="cmd-trigger-btn"
              type="button"
              onClick={openCmd}
              className="tool-btn tool-btn-text tool-btn-mono"
              aria-label={lang === 'id' ? '⌘K Menu Perintah (Ctrl+K)' : '⌘K Command Menu (Ctrl+K)'}
              title={lang === 'id' ? 'Aksi Cepat (Ctrl+K)' : 'Quick Actions (Ctrl+K)'}
            >
              <span>⌘K</span>
            </button>

            <button
              id="theme-toggle-btn"
              type="button"
              onClick={() => toggleTheme(true)}
              className="tool-btn tool-btn-icon"
              aria-label={lang === 'id' ? 'Ubah Tema' : 'Toggle Theme'}
              title={lang === 'id' ? 'Ubah Mode Gelap/Terang' : 'Toggle Dark/Light Mode'}
            >
              {theme === 'dark' ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>

          <button
            id="hamburger-btn"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`hamburger${menuOpen ? ' open' : ''}`}
            aria-label={lang === 'id' ? 'Menu Navigasi' : 'Menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="scroll-progress" className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div id="mobile-menu" className={`mobile-menu${menuOpen ? ' is-open' : ''}`}>
        <nav id="nav-mobile" className="container-xl mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-item${isActive ? ' active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
