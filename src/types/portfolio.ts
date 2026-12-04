export type SubjectIconKey =
  | 'compass'
  | 'cpu'
  | 'gamepad'
  | 'terminal'
  | 'clapperboard'
  | 'brain'
  | 'layers'
  | 'code'
  | 'sparkles';

export type SubjectPattern =
  | 'blueprint'
  | 'grid'
  | 'pixels'
  | 'wireframe'
  | 'timeline'
  | 'neural';

export type SubjectStatus = 'active' | 'completed' | 'upcoming';

export type ProjectStatus = 'completed' | 'in-progress' | 'prototype';

export type ResourceLinkType =
  | 'github'
  | 'demo'
  | 'itch'
  | 'video'
  | 'document'
  | 'download'
  | 'external';

export interface SubjectTheme {
  /** Primary hex accent unique to this subject (harmonized with dark violet base) */
  accent: string;
  /** Translucent background tint, e.g. rgba(..., 0.14) */
  accentSoft: string;
  /** Very subtle pattern tint, e.g. rgba(..., 0.08) */
  accentFaint: string;
  /** Border accent rgba */
  accentBorder: string;
  /** Subtle geometric background motif */
  pattern: SubjectPattern;
  /** Lucide icon identifier */
  icon: SubjectIconKey;
  /** Short technical pill shown on cards and header */
  badgeLabel: string;
}

export interface ResourceLink {
  type: ResourceLinkType;
  label: string;
  url: string;
}

export type MediaItem =
  | {
      type: 'image';
      /** Local path relative to /public (e.g. 'media/motores/demo/shot.png') or https URL */
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: 'video';
      /** Local .mp4/.webm relative to /public or https URL */
      src: string;
      title: string;
      poster?: string;
      caption?: string;
    }
  | {
      type: 'embed';
      /** YouTube or Vimeo URL (sanitized automatically to safe embed URL) */
      url: string;
      title: string;
      caption?: string;
    };

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  summary: string;
  /** Paragraphs rendered safely without raw HTML */
  description: string[];
  date: string;
  role?: string;
  status?: ProjectStatus;
  featured?: boolean;
  /** Optional cover image path or URL; falls back to first image media if omitted */
  coverImage?: string;
  tags: string[];
  highlights?: string[];
  media: MediaItem[];
  links: ResourceLink[];
}

export interface Subject {
  slug: string;
  code: string;
  name: string;
  shortDescription: string;
  description: string;
  focusArea: string;
  term?: string;
  status: SubjectStatus;
  technologies: string[];
  theme: SubjectTheme;
  projects: Project[];
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  kind: 'github' | 'github-ull' | 'linkedin' | 'itch' | 'email' | 'web';
}

export interface ProfileConfig {
  fullName: string;
  shortName: string;
  degree: string;
  institution: string;
  academicYear: string;
  tagline: string;
  bio: string;
  socials: SocialLink[];
}
