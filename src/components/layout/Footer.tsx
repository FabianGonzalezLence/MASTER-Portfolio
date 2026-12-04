import { Github, GraduationCap } from 'lucide-react';
import { profile } from '../../data/profile';
import { getSafeUrl } from '../../utils/url';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.meta}>
          <span className={styles.title}>
            {profile.fullName} · {profile.degree}
          </span>
          <span className={styles.sub}>
            {profile.institution} · {year}
          </span>
        </div>

        <div className={styles.links}>
          {profile.socials.map((social) => {
            const safeUrl = getSafeUrl(social.url);
            if (!safeUrl) return null;
            return (
              <a
                key={social.url}
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {social.kind === 'github-ull' ? (
                  <GraduationCap size={14} aria-hidden="true" />
                ) : (
                  <Github size={14} aria-hidden="true" />
                )}
                <span>{social.handle}</span>
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
