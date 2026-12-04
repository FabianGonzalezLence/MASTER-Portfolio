import type { Subject, SubjectTheme } from '../types/portfolio';

export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function hexToThemeColors(hex: string): Pick<
  SubjectTheme,
  'accent' | 'accentSoft' | 'accentFaint' | 'accentBorder'
> {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;

  const num = Number.parseInt(full, 16);
  const r = Number.isNaN(num) ? 167 : (num >> 16) & 255;
  const g = Number.isNaN(num) ? 139 : (num >> 8) & 255;
  const b = Number.isNaN(num) ? 250 : num & 255;

  return {
    accent: `#${full.toUpperCase()}`,
    accentSoft: `rgba(${r}, ${g}, ${b}, 0.14)`,
    accentFaint: `rgba(${r}, ${g}, ${b}, 0.08)`,
    accentBorder: `rgba(${r}, ${g}, ${b}, 0.34)`,
  };
}

async function parseResponse<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error ?? `Error HTTP ${res.status}`);
  }
  return data;
}

export async function saveSubjectToDisk(
  subject: Subject,
  previousSlug?: string,
): Promise<{ ok: true; slug: string }> {
  const res = await fetch('/__local-cms/subject', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subject, previousSlug }),
  });
  return parseResponse(res);
}

export async function deleteSubjectFromDisk(
  slug: string,
): Promise<{ ok: true; deleted: string }> {
  const res = await fetch(`/__local-cms/subject/${encodeURIComponent(slug)}`, {
    method: 'DELETE',
  });
  return parseResponse(res);
}

export async function uploadMediaToDisk(
  subjectSlug: string,
  projectSlug: string,
  file: File,
): Promise<{ ok: true; path: string }> {
  const params = new URLSearchParams({
    subject: subjectSlug,
    project: projectSlug,
    file: file.name,
  });

  const res = await fetch(`/__local-cms/media?${params.toString()}`, {
    method: 'POST',
    headers: { 'Content-Type': file.type || 'application/octet-stream' },
    body: file,
  });
  return parseResponse(res);
}
