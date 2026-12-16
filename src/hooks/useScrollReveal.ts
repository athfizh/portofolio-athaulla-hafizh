import { useEffect } from 'react';
import type { Lang } from '../types/portfolio';

function isInView(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  const height = window.innerHeight || document.documentElement.clientHeight;
  return rect.bottom > 0 && rect.top < height * 0.92;
}

export function revealElement(el: HTMLElement): void {
  const delay = Number(el.dataset.revealDelay || 0);
  if (delay) el.style.transitionDelay = `${delay}ms`;
  el.classList.add('is-visible');
}

export function revealPendingWithin(container: HTMLElement | null): void {
  if (!container) return;
  const targets = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'));
  targets.forEach((el) => {
    if (isInView(el)) revealElement(el);
    else {
      // Newly filtered items below fold still become visible right away on interaction.
      el.classList.add('is-visible');
    }
  });
}

export function useScrollReveal(appReady: boolean, lang: Lang): void {
  useEffect(() => {
    document.documentElement.classList.add('reveal-ready');
    if (!appReady) return;

    let io: IntersectionObserver | null = null;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'));
    if (!targets.length) return;

    const startTimer = window.setTimeout(() => {
      const pending: HTMLElement[] = [];

      targets.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        if (isInView(el)) revealElement(el);
        else pending.push(el);
      });

      if (!pending.length) return;

      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              revealElement(entry.target as HTMLElement);
              io?.unobserve(entry.target);
            });
          },
          { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
        );
        pending.forEach((el) => io?.observe(el));
      } else {
        pending.forEach(revealElement);
      }
    }, 120);

    const safetyTimer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach((el) => {
        if (isInView(el) || window.scrollY > 0) revealElement(el);
      });
    }, 1200);

    const hardFallbackTimer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach(revealElement);
    }, 4000);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(hardFallbackTimer);
      io?.disconnect();
    };
  }, [appReady, lang]);
}
