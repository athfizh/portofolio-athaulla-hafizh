import { useEffect, useState } from 'react';

interface ScrollState {
  scrolled: boolean;
  progress: number;
  showBackToTop: boolean;
  activeSection: string;
}

export function useScrollSpy(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrolled: false,
    progress: 0,
    showBackToTop: false,
    activeSection: 'about',
  });

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY;
      const winH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const scrollable = docH - winH;
      const progress = scrollable > 0 ? Math.min(Math.max(scrollY / scrollable, 0), 1) : 0;

      const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
      let activeSection = sections[0]?.id || 'about';

      if (winH + scrollY >= docH - 80 && sections.length > 0) {
        activeSection = sections[sections.length - 1].id;
      } else {
        for (const sec of sections) {
          const top = sec.offsetTop - 140;
          const height = sec.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            activeSection = sec.id;
          }
        }
      }

      setState({
        scrolled: scrollY > 10,
        progress,
        showBackToTop: scrollY > 350,
        activeSection,
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(update);
      ro.observe(document.documentElement);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('hashchange', update, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
      ro?.disconnect();
    };
  }, []);

  return state;
}

export function smoothScrollToTop(duration = 850): void {
  const startPosition = window.pageYOffset || document.documentElement.scrollTop;
  if (startPosition === 0) return;

  let startTime: number | null = null;
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function step(currentTime: number) {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startPosition * (1 - easeInOutCubic(progress)));
    if (elapsed < duration) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}
