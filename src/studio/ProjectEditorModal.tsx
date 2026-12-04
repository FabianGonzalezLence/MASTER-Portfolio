import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Film,
  Image as ImageIcon,
  Link2,
  PlayCircle,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  MediaItem,
  Project,
  ProjectStatus,
  ResourceLink,
  ResourceLinkType,
  Subject,
} from '../types/portfolio';
import { saveSubjectToDisk, slugify, uploadMediaToDisk } from './localCmsApi';
import styles from './StudioModal.module.css';

interface ProjectEditorModalProps {
  subject: Subject;
  initialProject?: Project;
  onClose: () => void;
  onSaved: (projectSlug: string) => void;
  onDeleted?: () => void;
}

const LINK_TYPES: Array<{ value: ResourceLinkType; label: string }> = [
  { value: 'github', label: 'Repositorio GitHub' },
  { value: 'itch', label: 'Itch.io' },
  { value: 'demo', label: 'Demo jugable' },
  { value: 'video', label: 'Vídeo externo' },
  { value: 'document', label: 'Documento / Memoria PDF' },
  { value: 'download', label: 'Descarga / Build' },
  { value: 'external', label: 'Enlace externo' },
];

function getDefaultDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${now.getFullYear()}-${month}`;
}

export function ProjectEditorModal({
  subject,
  initialProject,
  onClose,
  onSaved,
  onDeleted,
}: ProjectEditorModalProps) {
  const isEditing = Boolean(initialProject);

  const [title, setTitle] = useState(initialProject?.title ?? '');
  const [slug, setSlug] = useState(initialProject?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [subtitle, setSubtitle] = useState(initialProject?.subtitle ?? '');
  const [date, setDate] = useState(initialProject?.date ?? getDefaultDate());
  const [role, setRole] = useState(initialProject?.role ?? '');
  const [status, setStatus] = useState<ProjectStatus>(
    initialProject?.status ?? 'completed',
  );
  const [summary, setSummary] = useState(initialProject?.summary ?? '');
  const [descriptionText, setDescriptionText] = useState(
    initialProject?.description.join('\n\n') ?? '',
  );
  const [tagsText, setTagsText] = useState(initialProject?.tags.join(', ') ?? '');
  const [highlightsText, setHighlightsText] = useState(
    initialProject?.highlights?.join('\n') ?? '',
  );
  const [coverImage, setCoverImage] = useState(initialProject?.coverImage ?? '');
  const [media, setMedia] = useState<MediaItem[]>(initialProject?.media ?? []);
  const [links, setLinks] = useState<ResourceLink[]>(initialProject?.links ?? []);

  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const effectiveProjectSlug = slugify(slug || title) || 'nuevo-proyecto';

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleFileUpload = async (
    event: ChangeEvent<HTMLInputElement>,
    key: string,
    onPath: (relativePath: string) => void,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setError(null);
    try {
      setUploadingKey(key);
      const result = await uploadMediaToDisk(subject.slug, effectiveProjectSlug, file);
      onPath(result.path);
      if (file.size > 250 * 1024 * 1024) {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        setError(
          `Archivo guardado (${sizeMb} MB, gestionado por Git LFS). Ten en cuenta que GitHub Pages limita el tamaño total del sitio desplegado a ~1 GB.`,
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al subir el archivo.');
    } finally {
      setUploadingKey(null);
    }
  };

  const addMediaItem = (type: MediaItem['type']) => {
    if (type === 'image') {
      setMedia((prev) => [...prev, { type: 'image', src: '', alt: '', caption: '' }]);
    } else if (type === 'video') {
      setMedia((prev) => [...prev, { type: 'video', src: '', title: '', caption: '' }]);
    } else {
      setMedia((prev) => [...prev, { type: 'embed', url: '', title: '', caption: '' }]);
    }
  };

  const updateMediaItem = (index: number, next: MediaItem) => {
    setMedia((prev) => prev.map((item, idx) => (idx === index ? next : item)));
  };

  const moveMediaItem = (index: number, delta: -1 | 1) => {
    setMedia((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const current = copy[index]!;
      copy[index] = copy[target]!;
      copy[target] = current;
      return copy;
    });
  };

  const removeMediaItem = (index: number) => {
    setMedia((prev) => prev.filter((_, idx) => idx !== index));
  };

  const addLink = () => {
    setLinks((prev) => [
      ...prev,
      { type: 'github', label: 'Repositorio GitHub', url: '' },
    ]);
  };

  const updateLink = (index: number, next: ResourceLink) => {
    setLinks((prev) => prev.map((item, idx) => (idx === index ? next : item)));
  };

  const removeLink = (index: number) => {
    setLinks((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanSlug = slugify(slug || title);
    if (!title.trim() || !cleanSlug) {
      setError('El título y el slug del proyecto son obligatorios.');
      return;
    }

    const description = descriptionText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const highlights = highlightsText
      .split('\n')
      .map((h) => h.trim())
      .filter(Boolean);

    const cleanMedia: MediaItem[] = media
      .filter((item) => {
        if (item.type === 'embed') return Boolean(item.url.trim());
        return Boolean(item.src.trim());
      })
      .map((item) => {
        if (item.type === 'image') {
          return {
            type: 'image',
            src: item.src.trim(),
            alt: item.alt.trim() || title.trim(),
            ...(item.caption?.trim() ? { caption: item.caption.trim() } : {}),
          };
        }
        if (item.type === 'video') {
          return {
            type: 'video',
            src: item.src.trim(),
            title: item.title.trim() || title.trim(),
            ...(item.poster?.trim() ? { poster: item.poster.trim() } : {}),
            ...(item.caption?.trim() ? { caption: item.caption.trim() } : {}),
          };
        }
        return {
          type: 'embed',
          url: item.url.trim(),
          title: item.title.trim() || title.trim(),
          ...(item.caption?.trim() ? { caption: item.caption.trim() } : {}),
        };
      });

    const cleanLinks: ResourceLink[] = links
      .filter((l) => Boolean(l.url.trim()))
      .map((l) => ({
        type: l.type,
        label: l.label.trim() || 'Recurso',
        url: l.url.trim(),
      }));

    const projectPayload: Project = {
      slug: cleanSlug,
      title: title.trim(),
      ...(subtitle.trim() ? { subtitle: subtitle.trim() } : {}),
      summary: summary.trim() || description[0] || title.trim(),
      description,
      date: date.trim() || getDefaultDate(),
      ...(role.trim() ? { role: role.trim() } : {}),
      status,
      ...(coverImage.trim() ? { coverImage: coverImage.trim() } : {}),
      tags,
      ...(highlights.length > 0 ? { highlights } : {}),
      media: cleanMedia,
      links: cleanLinks,
    };

    const nextProjects = isEditing
      ? subject.projects.map((p) =>
          p.slug === initialProject?.slug ? projectPayload : p,
        )
      : [...subject.projects, projectPayload];

    const updatedSubject: Subject = {
      ...subject,
      projects: nextProjects,
    };

    try {
      setSaving(true);
      await saveSubjectToDisk(updatedSubject);
      onSaved(cleanSlug);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar el proyecto.');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initialProject) return;
    const confirmed = window.confirm(
      `¿Eliminar el proyecto "${initialProject.title}" de ${subject.name}?`,
    );
    if (!confirmed) return;

    const updatedSubject: Subject = {
      ...subject,
      projects: subject.projects.filter((p) => p.slug !== initialProject.slug),
    };

    try {
      setSaving(true);
      await saveSubjectToDisk(updatedSubject);
      onDeleted?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar el proyecto.');
      setSaving(false);
    }
  };

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" onClick={onClose}>
      <form
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.devTag}>
              Local Studio · {subject.name} (src/data/subjects/{subject.slug}.ts)
            </span>
            <h2 className={styles.title}>
              {isEditing ? `Editar proyecto` : 'Nuevo proyecto'}
            </h2>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Cerrar editor"
          >
            <X size={18} />
          </button>
        </div>

        <div className={styles.body}>
          {error && <div className={styles.errorBox}>{error}</div>}

          <div className={styles.section}>
            <span className={styles.sectionTitle}>Datos básicos</span>

            <div className={styles.row2}>
              <label className={styles.field}>
                <span className={styles.label}>Título del proyecto *</span>
                <input
                  className={styles.input}
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Ej. Motor 3D en Silk.NET"
                  required
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Slug (URL) *</span>
                <input
                  className={styles.input}
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugify(e.target.value));
                  }}
                  placeholder="motor-3d-silk-net"
                  required
                />
              </label>
            </div>

            <div className={styles.row3}>
              <label className={styles.field}>
                <span className={styles.label}>Subtítulo (opcional)</span>
                <input
                  className={styles.input}
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Práctica 1 · Renderizado"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Fecha</span>
                <input
                  className={styles.input}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="2026-04"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Estado</span>
                <select
                  className={styles.select}
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                >
                  <option value="completed">Completado</option>
                  <option value="in-progress">En desarrollo</option>
                  <option value="prototype">Prototipo</option>
                </select>
              </label>
            </div>

            <div className={styles.row2}>
              <label className={styles.field}>
                <span className={styles.label}>Rol (opcional)</span>
                <input
                  className={styles.input}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Programador de Motor / IA"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Etiquetas / Tecnologías (comas)</span>
                <input
                  className={styles.input}
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="C#, .NET, Silk.NET, OpenGL"
                />
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.label}>Resumen corto (tarjeta del proyecto)</span>
              <textarea
                className={styles.textarea}
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Resumen en 1-2 frases para la tarjeta..."
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>
                Descripción completa (separa párrafos con una línea en blanco)
              </span>
              <textarea
                className={styles.textarea}
                rows={4}
                value={descriptionText}
                onChange={(e) => setDescriptionText(e.target.value)}
                placeholder="Explica el objetivo, arquitectura y resultados del proyecto..."
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>
                Aspectos técnicos destacados (uno por línea, opcional)
              </span>
              <textarea
                className={styles.textarea}
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                placeholder="Implementación de ECS ligero&#10;Batch rendering con OpenGL"
              />
            </label>

            <div className={styles.field}>
              <span className={styles.label}>Imagen de portada (opcional)</span>
              <div className={styles.inputWithBtn}>
                <input
                  className={styles.input}
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="media/.../cover.png o https://..."
                />
                <label className={styles.uploadLabel}>
                  <Upload size={14} />
                  <span>{uploadingKey === 'cover' ? 'Subiendo...' : 'Subir'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className={styles.hiddenFile}
                    onChange={(e) => handleFileUpload(e, 'cover', setCoverImage)}
                  />
                </label>
              </div>
              <span className={styles.hint}>
                Los archivos subidos se guardan en public/media/{subject.slug}/
                {effectiveProjectSlug}/
              </span>
            </div>
          </div>

          {/* Galería multimedia */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTitle}>Galería multimedia</span>
              <div className={styles.smallBtnRow}>
                <button
                  type="button"
                  className={styles.smallBtn}
                  onClick={() => addMediaItem('image')}
                >
                  <ImageIcon size={13} /> + Imagen
                </button>
                <button
                  type="button"
                  className={styles.smallBtn}
                  onClick={() => addMediaItem('embed')}
                >
                  <PlayCircle size={13} /> + YouTube / Vimeo
                </button>
                <button
                  type="button"
                  className={styles.smallBtn}
                  onClick={() => addMediaItem('video')}
                >
                  <Film size={13} /> + Vídeo local
                </button>
              </div>
            </div>

            {media.length === 0 ? (
              <span className={styles.hint}>
                Aún no has añadido imágenes ni vídeos a la galería.
              </span>
            ) : (
              media.map((item, idx) => (
                <div key={idx} className={styles.itemCard}>
                  <div className={styles.itemTop}>
                    <span className={styles.itemIndex}>
                      #{idx + 1} ·{' '}
                      {item.type === 'image'
                        ? 'Imagen'
                        : item.type === 'embed'
                          ? 'Embed YouTube / Vimeo'
                          : 'Vídeo local'}
                    </span>
                    <div className={styles.smallBtnRow}>
                      <button
                        type="button"
                        className={styles.smallBtn}
                        onClick={() => moveMediaItem(idx, -1)}
                        disabled={idx === 0}
                        title="Subir"
                      >
                        <ArrowUp size={12} />
                      </button>
                      <button
                        type="button"
                        className={styles.smallBtn}
                        onClick={() => moveMediaItem(idx, 1)}
                        disabled={idx === media.length - 1}
                        title="Bajar"
                      >
                        <ArrowDown size={12} />
                      </button>
                      <button
                        type="button"
                        className={`${styles.smallBtn} ${styles.dangerBtn}`}
                        onClick={() => removeMediaItem(idx)}
                        title="Quitar"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  {item.type === 'image' && (
                    <>
                      <div className={styles.inputWithBtn}>
                        <input
                          className={styles.input}
                          value={item.src}
                          onChange={(e) =>
                            updateMediaItem(idx, { ...item, src: e.target.value })
                          }
                          placeholder="media/.../captura.png o https://..."
                        />
                        <label className={styles.uploadLabel}>
                          <Upload size={13} />
                          <span>
                            {uploadingKey === `media-${idx}` ? 'Subiendo...' : 'Subir'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            className={styles.hiddenFile}
                            onChange={(e) =>
                              handleFileUpload(e, `media-${idx}`, (path) =>
                                updateMediaItem(idx, { ...item, src: path }),
                              )
                            }
                          />
                        </label>
                      </div>
                      <div className={styles.row2}>
                        <input
                          className={styles.input}
                          value={item.alt}
                          onChange={(e) =>
                            updateMediaItem(idx, { ...item, alt: e.target.value })
                          }
                          placeholder="Texto alternativo (alt)"
                        />
                        <input
                          className={styles.input}
                          value={item.caption ?? ''}
                          onChange={(e) =>
                            updateMediaItem(idx, { ...item, caption: e.target.value })
                          }
                          placeholder="Pie de foto (opcional)"
                        />
                      </div>
                    </>
                  )}

                  {item.type === 'embed' && (
                    <>
                      <input
                        className={styles.input}
                        value={item.url}
                        onChange={(e) =>
                          updateMediaItem(idx, { ...item, url: e.target.value })
                        }
                        placeholder="https://www.youtube.com/watch?v=... o https://vimeo.com/..."
                      />
                      <div className={styles.row2}>
                        <input
                          className={styles.input}
                          value={item.title}
                          onChange={(e) =>
                            updateMediaItem(idx, { ...item, title: e.target.value })
                          }
                          placeholder="Título del vídeo"
                        />
                        <input
                          className={styles.input}
                          value={item.caption ?? ''}
                          onChange={(e) =>
                            updateMediaItem(idx, { ...item, caption: e.target.value })
                          }
                          placeholder="Descripción breve (opcional)"
                        />
                      </div>
                    </>
                  )}

                  {item.type === 'video' && (
                    <>
                      <div className={styles.inputWithBtn}>
                        <input
                          className={styles.input}
                          value={item.src}
                          onChange={(e) =>
                            updateMediaItem(idx, { ...item, src: e.target.value })
                          }
                          placeholder="media/.../clip.mp4"
                        />
                        <label className={styles.uploadLabel}>
                          <Upload size={13} />
                          <span>
                            {uploadingKey === `media-${idx}` ? 'Subiendo...' : 'Subir'}
                          </span>
                          <input
                            type="file"
                            accept="video/mp4,video/webm"
                            className={styles.hiddenFile}
                            onChange={(e) =>
                              handleFileUpload(e, `media-${idx}`, (path) =>
                                updateMediaItem(idx, { ...item, src: path }),
                              )
                            }
                          />
                        </label>
                      </div>
                      <div className={styles.row2}>
                        <input
                          className={styles.input}
                          value={item.title}
                          onChange={(e) =>
                            updateMediaItem(idx, { ...item, title: e.target.value })
                          }
                          placeholder="Título del vídeo"
                        />
                        <input
                          className={styles.input}
                          value={item.caption ?? ''}
                          onChange={(e) =>
                            updateMediaItem(idx, { ...item, caption: e.target.value })
                          }
                          placeholder="Descripción breve (opcional)"
                        />
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Enlaces y material */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTitle}>Material y enlaces</span>
              <button type="button" className={styles.smallBtn} onClick={addLink}>
                <Link2 size={13} /> + Añadir enlace / archivo
              </button>
            </div>

            {links.length === 0 ? (
              <span className={styles.hint}>
                Añade repositorios de GitHub, demos en Itch.io, memorias PDF o builds.
              </span>
            ) : (
              links.map((link, idx) => (
                <div key={idx} className={styles.itemCard}>
                  <div className={styles.itemTop}>
                    <span className={styles.itemIndex}>Recurso #{idx + 1}</span>
                    <button
                      type="button"
                      className={`${styles.smallBtn} ${styles.dangerBtn}`}
                      onClick={() => removeLink(idx)}
                    >
                      <Trash2 size={12} /> Quitar
                    </button>
                  </div>

                  <div className={styles.row2}>
                    <select
                      className={styles.select}
                      value={link.type}
                      onChange={(e) =>
                        updateLink(idx, {
                          ...link,
                          type: e.target.value as ResourceLinkType,
                        })
                      }
                    >
                      {LINK_TYPES.map((lt) => (
                        <option key={lt.value} value={lt.value}>
                          {lt.label}
                        </option>
                      ))}
                    </select>

                    <input
                      className={styles.input}
                      value={link.label}
                      onChange={(e) =>
                        updateLink(idx, { ...link, label: e.target.value })
                      }
                      placeholder="Etiqueta del botón"
                    />
                  </div>

                  <div className={styles.inputWithBtn}>
                    <input
                      className={styles.input}
                      value={link.url}
                      onChange={(e) =>
                        updateLink(idx, { ...link, url: e.target.value })
                      }
                      placeholder="https://github.com/... o ruta local media/.../memoria.pdf"
                    />
                    <label className={styles.uploadLabel} title="Subir PDF o ZIP local">
                      <Upload size={13} />
                      <span>
                        {uploadingKey === `link-${idx}` ? 'Subiendo...' : 'Subir archivo'}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.zip,image/*"
                        className={styles.hiddenFile}
                        onChange={(e) =>
                          handleFileUpload(e, `link-${idx}`, (path) =>
                            updateLink(idx, { ...link, url: path }),
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {error && (
          <div style={{ padding: '0 1.5rem 0.75rem' }}>
            <div className={styles.errorBox}>{error}</div>
          </div>
        )}

        <div className={styles.footer}>
          {isEditing && (
            <button
              type="button"
              className={`${styles.smallBtn} ${styles.dangerBtn}`}
              onClick={handleDelete}
              disabled={saving}
            >
              <Trash2 size={14} /> Eliminar proyecto
            </button>
          )}
          <div className={styles.footerRight}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className={styles.saveBtn} disabled={saving}>
              <Save size={15} />
              {saving ? 'Guardando en código...' : 'Guardar proyecto'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
