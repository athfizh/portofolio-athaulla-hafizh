import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { handleDialogTab, restoreFocusSafely } from '../utils/focusTrap';

interface CommandAction {
  id: string;
  label: string;
  badge: string;
  keywords?: string;
  run: () => void;
}

export function CommandPalette() {
  const { cmdOpen, closeCmd, openCv, openStudy, openProject, lang, setLang, toggleTheme, copyEmail } =
    useApp();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prevActiveRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const uLang = portfolioData.ui[lang];

  const actions = useMemo<CommandAction[]>(() => {
    const isId = lang === 'id';
    const scrollTo = (selector: string) => {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      {
        id: 'nav-about',
        label: isId ? 'Tentang (Profil)' : 'Go to: About',
        badge: isId ? 'Navigasi' : 'Section',
        run: () => scrollTo('#about'),
      },
      {
        id: 'nav-exp',
        label: isId ? 'Pengalaman & Delivery' : 'Go to: Experience',
        badge: isId ? 'Navigasi' : 'Section',
        run: () => scrollTo('#experience'),
      },
      {
        id: 'nav-case',
        label: isId ? 'Studi Kasus' : 'Go to: Case Studies',
        badge: isId ? 'Navigasi' : 'Section',
        run: () => scrollTo('#case-studies'),
      },
      {
        id: 'nav-skills',
        label: isId ? 'Perangkat & Sertifikasi' : 'Go to: Toolkit',
        badge: isId ? 'Navigasi' : 'Section',
        run: () => scrollTo('#skills'),
      },
      {
        id: 'nav-awards',
        label: isId ? 'Penghargaan' : 'Go to: Recognition',
        badge: isId ? 'Navigasi' : 'Section',
        run: () => scrollTo('#awards'),
      },
      {
        id: 'nav-contact',
        label: isId ? 'Kontak' : 'Go to: Contact',
        badge: isId ? 'Navigasi' : 'Section',
        run: () => scrollTo('#contact'),
      },
      {
        id: 'act-lang',
        label: isId ? 'Ganti Bahasa (English / Indonesia)' : 'Switch Language (EN / ID)',
        badge: isId ? 'Bahasa' : 'Language',
        run: () => setLang(lang === 'en' ? 'id' : 'en', true),
      },
      {
        id: 'act-theme',
        label: isId ? 'Ubah Mode Tema Gelap / Terang' : 'Toggle Dark / Light Mode',
        badge: isId ? 'Tema' : 'Theme',
        run: () => toggleTheme(true),
      },
      {
        id: 'act-email',
        label: isId ? 'Salin Alamat Email' : 'Copy Email Address',
        badge: 'Email',
        run: () => {
          void copyEmail(portfolioData.profile.email);
        },
      },
      {
        id: 'act-cv',
        label: isId ? 'Unduh CV' : 'Download CV',
        badge: isId ? 'Tautan' : 'Link',
        run: () => openCv(),
      },
      {
        id: 'act-linkedin',
        label: isId ? 'Kunjungi Profil LinkedIn' : 'Open LinkedIn Profile',
        badge: isId ? 'Sosial' : 'Social',
        run: () => window.open(portfolioData.profile.social.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-github',
        label: isId ? 'Kunjungi Profil GitHub' : 'Open GitHub Profile',
        badge: isId ? 'Sosial' : 'Social',
        run: () => window.open(portfolioData.profile.social.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-print',
        label: isId ? 'Cetak Halaman' : 'Print / Save as PDF',
        badge: isId ? 'Cetak' : 'Print',
        run: () => window.print(),
      },
      ...portfolioData.caseStudies.map((cs) => {
        const data = isId ? cs.idLang : cs.en;
        return {
          id: `case-${cs.slug}`,
          label: data.title,
          badge: isId ? 'Studi Kasus' : 'Case Study',
          keywords: `${cs.focus.join(' ')} ${data.outcomeHighlight}`,
          run: () => openStudy(cs.slug),
        };
      }),
      ...portfolioData.projects.map((p) => ({
        id: `proj-${p.id}`,
        label: p.title,
        badge: isId ? 'Proyek' : 'Project',
        keywords: `${p.tech.join(' ')} ${p.category}`,
        run: () => openProject(p.id),
      })),
    ];
  }, [lang, openCv, openStudy, openProject, setLang, toggleTheme, copyEmail]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.badge.toLowerCase().includes(q) ||
        (a.keywords ? a.keywords.toLowerCase().includes(q) : false)
    );
  }, [actions, query]);

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [query, cmdOpen]);

  useEffect(() => {
    let focusTimer = 0;
    if (cmdOpen) {
      prevActiveRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setActiveIndex(0);
      focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    } else if (prevActiveRef.current) {
      const target = prevActiveRef.current;
      prevActiveRef.current = null;
      restoreFocusSafely(target);
    }
    return () => {
      if (focusTimer) window.clearTimeout(focusTimer);
    };
  }, [cmdOpen]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>('.cmd-item.active');
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  useEffect(() => {
    if (!cmdOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCmd();
      } else if (e.key === 'Tab') {
        handleDialogTab(e, dialogRef.current);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length > 0) {
          setActiveIndex((prev) => (prev + 1) % filtered.length);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length > 0) {
          setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
        }
      } else if (e.key === 'Enter') {
        const target = filtered[safeActiveIndex];
        if (target) {
          e.preventDefault();
          target.run();
          closeCmd();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cmdOpen, filtered, safeActiveIndex, closeCmd]);

  return (
    <div
      id="cmd-backdrop"
      className={`cmd-backdrop${cmdOpen ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Command Menu"
      aria-hidden={!cmdOpen}
    >
      <button
        type="button"
        className="modal-scrim-btn"
        tabIndex={-1}
        aria-hidden="true"
        onClick={closeCmd}
      />
      <div ref={dialogRef} className="cmd-modal">
        <div className="cmd-input-wrap">
          <label htmlFor="cmd-input" className="sr-only">
            {uLang.actions.cmdPlaceholder}
          </label>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--muted)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            id="cmd-input"
            className="cmd-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={uLang.actions.cmdPlaceholder}
            autoComplete="off"
            spellCheck={false}
          />
          <span className="cmd-badge" aria-hidden="true">
            ESC
          </span>
        </div>

        <div ref={listRef} id="cmd-list" className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">{uLang.actions.noCmdResults}</div>
          ) : (
            filtered.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={`cmd-item${i === safeActiveIndex ? ' active' : ''}`}
                role="option"
                aria-selected={i === safeActiveIndex}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => {
                  item.run();
                  closeCmd();
                }}
              >
                <span className="cmd-item-left">{item.label}</span>
                <span className="cmd-badge">{item.badge}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
