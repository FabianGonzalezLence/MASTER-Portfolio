export interface SafeEmbed {
  provider: 'youtube' | 'vimeo';
  embedUrl: string;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const VIMEO_ID_REGEX = /^\d{6,12}$/;

/**
 * Strictly parses YouTube or Vimeo URLs and extracts only the validated video ID,
 * returning a privacy-enhanced embed URL. Rejects arbitrary iframes.
 */
export function parseSafeVideoEmbed(rawUrl: string): SafeEmbed | null {
  try {
    const url = new URL(rawUrl.trim());
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return null;
    }

    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    // YouTube standard, shorts, embed, and youtu.be
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      let id = url.searchParams.get('v');
      if (!id) {
        const parts = url.pathname.split('/').filter(Boolean);
        if (parts[0] === 'embed' || parts[0] === 'shorts') {
          id = parts[1] ?? null;
        }
      }
      if (id && YOUTUBE_ID_REGEX.test(id)) {
        return {
          provider: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        };
      }
    }

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0] ?? null;
      if (id && YOUTUBE_ID_REGEX.test(id)) {
        return {
          provider: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        };
      }
    }

    // Vimeo
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const parts = url.pathname.split('/').filter(Boolean);
      const candidate = parts[parts.length - 1] ?? null;
      if (candidate && VIMEO_ID_REGEX.test(candidate)) {
        return {
          provider: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${candidate}?dnt=1`,
        };
      }
    }

    return null;
  } catch {
    return null;
  }
}
