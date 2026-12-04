import { FolderOpen } from 'lucide-react';
import type { Subject } from '../../types/portfolio';
import styles from './EmptyProjectsState.module.css';

interface EmptyProjectsStateProps {
  subject: Subject;
}

export function EmptyProjectsState({ subject }: EmptyProjectsStateProps) {
  return (
    <div className={styles.box}>
      <span className={styles.icon}>
        <FolderOpen size={24} aria-hidden="true" />
      </span>
      <h2 className={styles.title}>Próximamente · Proyectos en preparación</h2>
      <p className={styles.text}>
        Esta asignatura aún no tiene trabajos publicados en el portfolio. Los proyectos,
        vídeos y repositorios de {subject.name} se irán añadiendo conforme avancen las
        entregas del máster.
      </p>
      <span className={styles.codeHint}>
        src/data/subjects/{subject.slug}.ts
      </span>
    </div>
  );
}
