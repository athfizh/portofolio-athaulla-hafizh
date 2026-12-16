const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/** Keep keyboard Tab / Shift+Tab cycling strictly inside an open dialog container. */
export function handleDialogTab(e: KeyboardEvent, container: HTMLElement | null): void {
  if (e.key !== 'Tab' || !container) return;

  const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.getAttribute('aria-hidden') !== 'true'
  );
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (e.shiftKey) {
    if (!active || !container.contains(active) || active === first) {
      e.preventDefault();
      last.focus();
    }
  } else if (!active || !container.contains(active) || active === last) {
    e.preventDefault();
    first.focus();
  }
}

/** Restore focus after a dialog closes unless another dialog is active or target became hidden. */
export function restoreFocusSafely(
  target: HTMLElement | null,
  fallbackSelector = '#cmd-trigger-btn'
): void {
  const anotherDialogOpen = Boolean(document.querySelector('[role="dialog"].open'));
  if (anotherDialogOpen) return;

  if (
    target &&
    target.isConnected &&
    !target.closest('[aria-hidden="true"]') &&
    typeof target.focus === 'function'
  ) {
    target.focus();
    return;
  }

  const fallback = document.querySelector<HTMLElement>(fallbackSelector);
  if (fallback && typeof fallback.focus === 'function') {
    fallback.focus();
  }
}
