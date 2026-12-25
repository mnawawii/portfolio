/**
 * Helper utilities for base-path-safe URLs and TODO filtering.
 */

export function isTodo(value: string | null | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return trimmed.length === 0 || trimmed.toUpperCase().startsWith('TODO');
}

/**
 * Prepends Astro's configured BASE_URL to internal paths safely,
 * ensuring no duplicate or missing slashes.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;

  if (!path || path === '/') {
    return normalizedBase;
  }

  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
