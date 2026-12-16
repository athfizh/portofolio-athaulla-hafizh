/** Read an allowed string literal query parameter from the current URL safely. */
export function readQueryEnum<T extends string>(key: string, allowed: readonly T[]): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = new URLSearchParams(window.location.search).get(key);
    return val && (allowed as readonly string[]).includes(val) ? (val as T) : null;
  } catch {
    return null;
  }
}

/** Synchronize a single URL query parameter without altering pathname, hash, or browser history stack. */
export function syncQueryParam(key: string, value: string | null): void {
  if (typeof window === 'undefined' || typeof window.history?.replaceState !== 'function') return;
  try {
    const url = new URL(window.location.href);
    if (value === null || value === '') {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, value);
    }
    const nextSearch = url.searchParams.toString();
    const nextRelative = `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`;
    window.history.replaceState(null, '', nextRelative);
  } catch {
    // Ignore history API restrictions in embedded contexts
  }
}
