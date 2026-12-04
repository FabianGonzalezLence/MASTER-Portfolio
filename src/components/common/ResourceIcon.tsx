import {
  Download,
  ExternalLink,
  FileText,
  Gamepad2,
  Github,
  Play,
  Video,
} from 'lucide-react';
import type { ResourceLinkType } from '../../types/portfolio';

interface ResourceIconProps {
  type: ResourceLinkType;
  size?: number;
}

export function ResourceIcon({ type, size = 16 }: ResourceIconProps) {
  switch (type) {
    case 'github':
      return <Github size={size} aria-hidden="true" />;
    case 'demo':
      return <Play size={size} aria-hidden="true" />;
    case 'itch':
      return <Gamepad2 size={size} aria-hidden="true" />;
    case 'video':
      return <Video size={size} aria-hidden="true" />;
    case 'document':
      return <FileText size={size} aria-hidden="true" />;
    case 'download':
      return <Download size={size} aria-hidden="true" />;
    case 'external':
    default:
      return <ExternalLink size={size} aria-hidden="true" />;
  }
}
