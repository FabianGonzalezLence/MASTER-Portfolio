import { useEffect, useState } from 'react';
import { Film, Maximize2, PlayCircle, X } from 'lucide-react';
import type { MediaItem } from '../../types/portfolio';
import { parseSafeVideoEmbed } from '../../utils/media';
import { resolveAssetUrl } from '../../utils/url';
import styles from './MediaGallery.module.css';

interface MediaGalleryProps {
  items: MediaItem[];
}

export function MediaGallery({ items }: MediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeItem = items[activeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  if (items.length === 0 || !activeItem) {
    return null;
  }

  const renderStage = () => {
    if (activeItem.type === 'image') {
      const src = resolveAssetUrl(activeItem.src);
      if (!src) {
        return <p className={styles.invalidMedia}>Ruta de imagen no válida.</p>;
      }
      return (
        <button
          type="button"
          className={styles.stageImageBtn}
          onClick={() => setLightboxOpen(true)}
          aria-label={`Ampliar imagen: ${activeItem.alt}`}
        >
          <img src={src} alt={activeItem.alt} className={styles.stageImage} />
          <span className={styles.zoomHint}>
            <Maximize2 size={13} aria-hidden="true" /> Ampliar
          </span>
        </button>
      );
    }

    if (activeItem.type === 'video') {
      const src = resolveAssetUrl(activeItem.src);
      const poster = activeItem.poster ? resolveAssetUrl(activeItem.poster) : undefined;
      if (!src) {
        return <p className={styles.invalidMedia}>Ruta de vídeo no válida.</p>;
      }
      return (
        <video
          key={src}
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          className={styles.stageVideo}
          aria-label={activeItem.title}
        />
      );
    }

    const embed = parseSafeVideoEmbed(activeItem.url);
    if (!embed) {
      return (
        <p className={styles.invalidMedia}>
          Enlace de vídeo no compatible. Usa una URL válida de YouTube o Vimeo.
        </p>
      );
    }

    return (
      <iframe
        key={embed.embedUrl}
        src={embed.embedUrl}
        title={activeItem.title}
        className={styles.stageIframe}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  };

  const activeImageSrc =
    activeItem.type === 'image' ? resolveAssetUrl(activeItem.src) : undefined;

  return (
    <div className={styles.gallery}>
      <div className={styles.stage}>{renderStage()}</div>

      {activeItem.caption && <p className={styles.caption}>{activeItem.caption}</p>}

      {items.length > 1 && (
        <div className={styles.thumbs} role="tablist" aria-label="Galería multimedia">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            const thumbSrc =
              item.type === 'image' ? resolveAssetUrl(item.src) : undefined;

            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`${styles.thumbBtn} ${isActive ? styles.thumbActive : ''}`}
              >
                {item.type === 'image' && thumbSrc ? (
                  <img
                    src={thumbSrc}
                    alt={item.alt}
                    className={styles.thumbImg}
                    loading="lazy"
                  />
                ) : (
                  <div className={styles.thumbVideoStub}>
                    {item.type === 'embed' ? (
                      <PlayCircle size={20} aria-hidden="true" />
                    ) : (
                      <Film size={20} aria-hidden="true" />
                    )}
                    <span>{item.type === 'embed' ? 'Embed' : 'Vídeo'}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {lightboxOpen && activeItem.type === 'image' && activeImageSrc && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => setLightboxOpen(false)}
            aria-label="Cerrar imagen"
          >
            <X size={20} />
          </button>
          <img
            src={activeImageSrc}
            alt={activeItem.alt}
            className={styles.lightboxImg}
            onClick={(e) => e.stopPropagation()}
          />
          {activeItem.caption && (
            <p className={styles.lightboxCaption}>{activeItem.caption}</p>
          )}
        </div>
      )}
    </div>
  );
}
