import { ArrowUpRight } from 'lucide-react';
import type { ResourceLink } from '../../types/portfolio';
import { resolveAssetUrl } from '../../utils/url';
import { ResourceIcon } from '../common/ResourceIcon';
import styles from './ResourceLinks.module.css';

interface ResourceLinksProps {
  links: ResourceLink[];
}

export function ResourceLinks({ links }: ResourceLinksProps) {
  if (links.length === 0) return null;

  return (
    <div className={styles.list}>
      {links.map((link) => {
        const safeUrl = resolveAssetUrl(link.url);
        if (!safeUrl) return null;

        const isPrimary = link.type === 'github' || link.type === 'demo' || link.type === 'itch';
        return (
          <a
            key={`${link.type}-${link.url}`}
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.linkBtn} ${isPrimary ? styles.primaryLink : ''}`}
          >
            <span className={styles.left}>
              <ResourceIcon type={link.type} size={16} />
              <span>{link.label}</span>
            </span>
            <ArrowUpRight size={15} className={styles.arrow} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
