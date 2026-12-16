import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring || isCoarse || reduced) {
      if (dot) dot.style.display = 'none';
      if (ring) ring.style.display = 'none';
      return;
    }

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId: number | null = null;

    const loop = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;

      // Pause rAF loop once the ring converges so idle tabs consume zero CPU.
      if (Math.abs(mx - rx) > 0.15 || Math.abs(my - ry) > 0.15) {
        rafId = requestAnimationFrame(loop);
      } else {
        rx = mx;
        ry = my;
        ring.style.left = `${rx}px`;
        ring.style.top = `${ry}px`;
        rafId = null;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
      if (rafId === null) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest('a, button, .cmd-item, [role="button"]')) {
        dot.classList.add('hovered');
        ring.classList.add('hovered');
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest('a, button, .cmd-item, [role="button"]')) {
        dot.classList.remove('hovered');
        ring.classList.remove('hovered');
      }
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} id="cursor-dot" className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} id="cursor-ring" className="cursor-ring" aria-hidden="true" />
    </>
  );
}
