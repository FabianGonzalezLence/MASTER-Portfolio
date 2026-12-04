import { ArrowUpRight, Github, GraduationCap } from 'lucide-react';
import { profile } from '../../data/profile';
import { getPortfolioStats } from '../../data/subjects';
import { getSafeUrl } from '../../utils/url';
import styles from './Hero.module.css';

export function Hero() {
  const stats = getPortfolioStats();

  return (
    <section className={styles.hero} aria-label="Presentación del portfolio">
      <div className={styles.layout}>
        <div>
          <div className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            <span>
              {profile.degree} · {profile.institution}
            </span>
          </div>

          <h1 className={styles.title}>{profile.fullName}</h1>
          <p className={styles.subtitle}>{profile.tagline}</p>
          <p className={styles.bio}>{profile.bio}</p>

          <div className={styles.socialRow}>
            {profile.socials.map((social, idx) => {
              const safeUrl = getSafeUrl(social.url);
              if (!safeUrl) return null;
              const isSecondary = idx > 0;
              return (
                <a
                  key={social.url}
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.socialBtn} ${
                    isSecondary ? styles.socialBtnSecondary : ''
                  }`}
                >
                  {social.kind === 'github-ull' ? (
                    <GraduationCap size={16} aria-hidden="true" />
                  ) : (
                    <Github size={16} aria-hidden="true" />
                  )}
                  <span>{social.label}</span>
                  <span className={styles.handle}>{social.handle}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className={styles.statsPanel} aria-label="Resumen del portfolio">
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.totalSubjects}</span>
            <span className={styles.statLabel}>Asignaturas</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.totalProjects}</span>
            <span className={styles.statLabel}>Proyectos</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.totalTechnologies}</span>
            <span className={styles.statLabel}>Tecnologías</span>
          </div>
        </div>
      </div>
    </section>
  );
}
