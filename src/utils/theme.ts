import type { CSSProperties } from 'react';
import type { SubjectTheme } from '../types/portfolio';

export function getSubjectThemeStyle(theme: SubjectTheme): CSSProperties {
  return {
    '--subject-accent': theme.accent,
    '--subject-accent-soft': theme.accentSoft,
    '--subject-accent-faint': theme.accentFaint,
    '--subject-accent-border': theme.accentBorder,
  } as CSSProperties;
}

export function getPatternClass(pattern: SubjectTheme['pattern']): string {
  return `pattern-${pattern}`;
}
