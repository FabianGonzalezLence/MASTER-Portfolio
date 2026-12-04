import {
  BrainCircuit,
  Clapperboard,
  Code2,
  Compass,
  Cpu,
  Gamepad2,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { SubjectIconKey } from '../../types/portfolio';

interface SubjectIconProps {
  name: SubjectIconKey;
  size?: number;
  className?: string;
}

export function SubjectIcon({ name, size = 22, className }: SubjectIconProps) {
  switch (name) {
    case 'compass':
      return <Compass size={size} className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu size={size} className={className} aria-hidden="true" />;
    case 'gamepad':
      return <Gamepad2 size={size} className={className} aria-hidden="true" />;
    case 'terminal':
      return <Terminal size={size} className={className} aria-hidden="true" />;
    case 'clapperboard':
      return <Clapperboard size={size} className={className} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit size={size} className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers size={size} className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 size={size} className={className} aria-hidden="true" />;
    case 'sparkles':
    default:
      return <Sparkles size={size} className={className} aria-hidden="true" />;
  }
}
