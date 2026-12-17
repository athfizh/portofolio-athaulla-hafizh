import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { Lang, Theme } from '../types/portfolio';
import { copyToClipboard } from '../utils/clipboard';
import { readQueryEnum, syncQueryParam } from '../utils/urlQuery';

interface ToastState {
  visible: boolean;
  message: string;
  icon: string;
}

interface LightboxState {
  open: boolean;
  src: string;
  caption: string;
}

interface AppContextValue {
  lang: Lang;
  setLang: (next: Lang, showFeedback?: boolean) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: (showFeedback?: boolean) => void;
  toast: ToastState;
  showToast: (message: string, icon?: string) => void;
  copyEmail: (email: string) => Promise<void>;
  lightbox: LightboxState;
  openLightbox: (src: string, caption: string) => void;
  closeLightbox: () => void;
  cmdOpen: boolean;
  openCmd: () => void;
  closeCmd: () => void;
  toggleCmd: () => void;
  cvOpen: boolean;
  openCv: () => void;
  closeCv: () => void;
  requestedStudy: string | null;
  openStudy: (slug: string) => void;
  clearRequestedStudy: () => void;
  requestedProjectId: string | null;
  openProject: (id: string) => void;
  clearRequestedProject: () => void;
  appReady: boolean;
  markAppReady: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const fromUrl = readQueryEnum('lang', ['en', 'id']);
  if (fromUrl) return fromUrl;
  const stored = localStorage.getItem('portfolio_lang');
  return stored === 'id' ? 'id' : 'en';
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const META_TITLE: Record<Lang, string> = {
  en: 'Athaulla Hafizh | Project Coordination, Frontend & Full-Stack Delivery',
  id: 'Athaulla Hafizh | Koordinasi Proyek, Frontend & Full-Stack',
};

const META_DESC: Record<Lang, string> = {
  en: 'Project coordinator, Frontend, and Full-Stack developer at Polinema, Chairman of HMTI 2026/2027. Coordinates 10 programs across 5 departments and builds production React, Laravel, and Flutter software.',
  id: 'Koordinator proyek serta pengembang Frontend dan Full-Stack di Polinema, Ketua Umum HMTI 2026/2027. Mengoordinasikan 10 program di 5 departemen dan membangun software React, Laravel, dan Flutter.',
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [toast, setToast] = useState<ToastState>({ visible: false, message: '', icon: '✓' });
  const [lightbox, setLightbox] = useState<LightboxState>({ open: false, src: '', caption: '' });
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [requestedStudy, setRequestedStudy] = useState<string | null>(null);
  const [requestedProjectId, setRequestedProjectId] = useState<string | null>(null);
  const [appReady, setAppReady] = useState(false);

  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message: string, icon = '✓') => {
    setToast({ visible: true, message, icon });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2500);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = META_TITLE[lang];
    localStorage.setItem('portfolio_lang', lang);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', META_DESC[lang]);
    }
  }, [lang]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#121210' : '#F6F4EF');
    }
  }, [theme]);

  const setLang = useCallback(
    (next: Lang, showFeedback = true) => {
      setLangState(next);
      syncQueryParam('lang', next);
      if (showFeedback) {
        showToast(
          next === 'id' ? 'Bahasa diubah ke Bahasa Indonesia' : 'Language switched to English',
          '🌐'
        );
      }
    },
    [showToast]
  );

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'id' : 'en', true);
  }, [lang, setLang]);

  const toggleTheme = useCallback(
    (showFeedback = true) => {
      setTheme((prev) => {
        const next: Theme = prev === 'dark' ? 'light' : 'dark';
        if (showFeedback) {
          const msg =
            lang === 'id'
              ? next === 'dark'
                ? 'Tema gelap diaktifkan'
                : 'Tema terang diaktifkan'
              : next === 'dark'
                ? 'Dark theme enabled'
                : 'Light theme enabled';
          showToast(msg, '🌓');
        }
        return next;
      });
    },
    [lang, showToast]
  );

  const copyEmail = useCallback(
    async (email: string) => {
      const ok = await copyToClipboard(email);
      if (ok) {
        showToast(lang === 'id' ? `Email disalin: ${email}` : `Email copied: ${email}`, '✓');
      } else {
        showToast(lang === 'id' ? 'Gagal menyalin' : 'Failed to copy', '✕');
      }
    },
    [lang, showToast]
  );

  const openLightbox = useCallback((src: string, caption: string) => {
    setLightbox({ open: true, src, caption });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, open: false }));
  }, []);

  const openCmd = useCallback(() => setCmdOpen(true), []);
  const closeCmd = useCallback(() => setCmdOpen(false), []);
  const toggleCmd = useCallback(() => setCmdOpen((prev) => !prev), []);
  const openCv = useCallback(() => setCvOpen(true), []);
  const closeCv = useCallback(() => setCvOpen(false), []);
  const openStudy = useCallback((slug: string) => setRequestedStudy(slug), []);
  const clearRequestedStudy = useCallback(() => setRequestedStudy(null), []);
  const openProject = useCallback((id: string) => setRequestedProjectId(id), []);
  const clearRequestedProject = useCallback(() => setRequestedProjectId(null), []);

  const markAppReady = useCallback(() => {
    document.documentElement.classList.add('app-ready');
    setAppReady(true);
  }, []);

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (lightbox.open || cmdOpen || cvOpen) {
      document.body.style.overflow = 'hidden';
    } else if (appReady) {
      document.body.style.overflow = '';
    }
  }, [lightbox.open, cmdOpen, cvOpen, appReady]);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleCmd();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleCmd]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
        toast,
        showToast,
        copyEmail,
        lightbox,
        openLightbox,
        closeLightbox,
        cmdOpen,
        openCmd,
        closeCmd,
        toggleCmd,
        cvOpen,
        openCv,
        closeCv,
        requestedStudy,
        openStudy,
        clearRequestedStudy,
        requestedProjectId,
        openProject,
        clearRequestedProject,
        appReady,
        markAppReady,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
