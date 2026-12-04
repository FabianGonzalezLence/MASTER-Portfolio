/**
 * Validates that a URL uses an allowed protocol (http, https, mailto)
 * or is a safe relative path without protocol-relative / javascript: vectors.
 */
export function isSafeUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  // Reject protocol-relative URLs like //evil.com
  if (trimmed.startsWith('//')) return false;

  // Allow safe relative paths
  if (trimmed.startsWith('./') || trimmed.startsWith('/') || !trimmed.includes(':')) {
    return !/[\u0000-\u001F\u007F]/.test(trimmed);
  }

  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

/**
 * Returns the sanitized URL if valid, or undefined if unsafe.
 */
export function getSafeUrl(rawUrl: string): string | undefined {
  const trimmed = rawUrl.trim();
  return isSafeUrl(trimmed) ? trimmed : undefined;
}

/**
 * Resolves a local asset path against Vite's BASE_URL while leaving
 * validated external http(s) URLs untouched.
 */
export function resolveAssetUrl(src: string): string | undefined {
  const trimmed = src.trim();
  if (!trimmed || !isSafeUrl(trimmed)) return undefined;

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedSrc = trimmed.replace(/^\.?\//, '');
  return `${normalizedBase}${normalizedSrc}`;
}
