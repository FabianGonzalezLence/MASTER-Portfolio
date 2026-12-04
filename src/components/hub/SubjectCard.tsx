import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Subject } from '../../types/portfolio';
import { getPatternClass, getSubjectThemeStyle } from '../../utils/theme';
import { SubjectIcon } from '../common/SubjectIcon';
import styles from './SubjectCard.module.css';

interface SubjectCardProps {
  subject: Subject;
}

export function SubjectCard({ subject }: SubjectCardProps) {
  const projectCount = subject.projects.length;
  const projectLabel =
    projectCount === 0
      ? 'Sin proyectos aún'
      : projectCount === 1
        ? '1 proyecto'
        : `${projectCount} proyectos`;

  return (
    <Link
      to={`/asignatura/${subject.slug}`}
      className={styles.card}
      style={getSubjectThemeStyle(subject.theme)}
    >
      <div className={`${styles.banner} ${getPatternClass(subject.theme.pattern)}`}>
        <div className={styles.bannerTop}>
          <span className={styles.iconWrap}>
            <SubjectIcon name={subject.theme.icon} size={22} />
          </span>
          <div className={styles.metaRight}>
            <span className={styles.code}>{subject.code}</span>
            <span className={styles.domainBadge}>{subject.theme.badgeLabel}</span>
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <h2 className={styles.title}>{subject.name}</h2>
        <p className={styles.focus}>{subject.focusArea}</p>
        <p className={styles.description}>{subject.shortDescription}</p>

        <div className={styles.tags}>
          {subject.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className={styles.tag}>
              {tech}
            </span>
          ))}
        </div>

        <div className={styles.footer}>
          <span
            className={`${styles.projectCount} ${
              projectCount > 0 ? styles.projectCountActive : ''
            }`}
          >
            {projectLabel}
          </span>
          <span className={styles.cta}>
            Explorar <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
