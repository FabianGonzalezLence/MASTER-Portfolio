import { Gamepad2, Github, GraduationCap, LayoutGrid } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile';
import { getSafeUrl } from '../../utils/url';
import styles from './Navbar.module.css';

export function Navbar() {
  const location = useLocation();
  const isHub = location.pathname === '/';

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="Ir al HUB principal">
          <span className={styles.brandIcon}>
            <Gamepad2 size={18} aria-hidden="true" />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandTitle}>{profile.fullName}</span>
            <span className={styles.brandSub}>{profile.shortName} · ULL</span>
          </span>
        </Link>

        <nav className={styles.navActions} aria-label="Navegación principal">
          {import.meta.env.DEV && (
            <span
              className={styles.devBadge}
              title="Modo edición activo solo en localhost. Los cambios se guardan en el código fuente."
            >
              <span className={styles.devDot} aria-hidden="true" />
              <span>LOCAL STUDIO</span>
            </span>
          )}

          <Link
            to="/"
            className={`${styles.navLink} ${isHub ? styles.navLinkActive : ''}`}
          >
            <LayoutGrid size={15} aria-hidden="true" />
            <span>HUB</span>
          </Link>

          {profile.socials.map((social) => {
            const safeUrl = getSafeUrl(social.url);
            if (!safeUrl) return null;
            const isUll = social.kind === 'github-ull';
            return (
              <a
                key={social.url}
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialPill}
                title={`${social.label} (${social.handle})`}
              >
                {isUll ? (
                  <GraduationCap size={14} aria-hidden="true" />
                ) : (
                  <Github size={14} aria-hidden="true" />
                )}
                <span className={styles.socialLabel}>
                  {isUll ? 'GitHub ULL' : 'GitHub'}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
