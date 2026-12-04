import { ArrowRight, Film, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project, Subject } from '../../types/portfolio';
import { getPatternClass } from '../../utils/theme';
import { resolveAssetUrl } from '../../utils/url';
import { SubjectIcon } from '../common/SubjectIcon';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  subject: Subject;
  project: Project;
}

const STATUS_LABELS: Record<NonNullable<Project['status']>, string> = {
  completed: 'Completado',
  'in-progress': 'En desarrollo',
  prototype: 'Prototipo',
};

export function ProjectCard({ subject, project }: ProjectCardProps) {
  const firstImage = project.media.find((item) => item.type === 'image');
  const rawCover = project.coverImage ?? (firstImage ? firstImage.src : undefined);
  const coverUrl = rawCover ? resolveAssetUrl(rawCover) : undefined;

  const hasVideo = project.media.some((item) => item.type === 'video' || item.type === 'embed');
  const imageCount = project.media.filter((item) => item.type === 'image').length;

  return (
    <Link
      to={`/asignatura/${subject.slug}/${project.slug}`}
      className={styles.card}
    >
      <div className={styles.thumbWrap}>
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Portada de ${project.title}`}
            className={styles.thumbImg}
            loading="lazy"
          />
        ) : (
          <div
            className={`${styles.thumbFallback} ${getPatternClass(subject.theme.pattern)}`}
          >
            <SubjectIcon name={subject.theme.icon} size={28} />
            <span className={styles.thumbFallbackLabel}>{subject.theme.badgeLabel}</span>
          </div>
        )}

        {(hasVideo || imageCount > 0) && (
          <div className={styles.mediaBadges}>
            {imageCount > 0 && (
              <span className={styles.mediaBadge}>
                <ImageIcon size={12} aria-hidden="true" /> {imageCount}
              </span>
            )}
            {hasVideo && (
              <span className={styles.mediaBadge}>
                <Film size={12} aria-hidden="true" /> Vídeo
              </span>
            )}
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.topMeta}>
          <span className={styles.date}>{project.date}</span>
          {project.status && (
            <span className={styles.status}>{STATUS_LABELS[project.status]}</span>
          )}
        </div>

        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>

        <div className={styles.tags}>
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.footer}>
          <span className={styles.linkCount}>
            {project.links.length > 0
              ? `${project.links.length} ${project.links.length === 1 ? 'recurso' : 'recursos'}`
              : 'Ficha técnica'}
          </span>
          <span className={styles.cta}>
            Ver proyecto <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
