import { useEffect, useState, type FormEvent } from 'react';
import { Save, Trash2, X } from 'lucide-react';
import type {
  Subject,
  SubjectIconKey,
  SubjectPattern,
  SubjectStatus,
} from '../types/portfolio';
import {
  deleteSubjectFromDisk,
  hexToThemeColors,
  saveSubjectToDisk,
  slugify,
} from './localCmsApi';
import styles from './StudioModal.module.css';

interface SubjectEditorModalProps {
  initialSubject?: Subject;
  nextCodeSuggestion?: string;
  onClose: () => void;
  onSaved: (slug: string) => void;
  onDeleted?: () => void;
}

const ACCENT_PRESETS = [
  '#C084FC',
  '#818CF8',
  '#38BDF8',
  '#34D399',
  '#FBBF24',
  '#F472B6',
  '#A78BFA',
  '#FB7185',
];

const PATTERNS: Array<{ value: SubjectPattern; label: string }> = [
  { value: 'blueprint', label: 'Blueprint (cuadrícula fina)' },
  { value: 'grid', label: 'Grid 3D (viewport)' },
  { value: 'pixels', label: 'Pixels (puntos 2D)' },
  { value: 'wireframe', label: 'Wireframe (diagonales)' },
  { value: 'timeline', label: 'Timeline (líneas horizontales)' },
  { value: 'neural', label: 'Neural (nodos)' },
];

const ICONS: Array<{ value: SubjectIconKey; label: string }> = [
  { value: 'compass', label: 'Brújula (Diseño)' },
  { value: 'cpu', label: 'CPU (Motores)' },
  { value: 'gamepad', label: 'Mando (Gameplay / 2D)' },
  { value: 'terminal', label: 'Terminal (Bajo nivel / Motor)' },
  { value: 'clapperboard', label: 'Claqueta (Producción)' },
  { value: 'brain', label: 'Cerebro (IA)' },
  { value: 'layers', label: 'Capas (Gráficos / Shaders)' },
  { value: 'code', label: 'Código' },
  { value: 'sparkles', label: 'Destellos (Creativo)' },
];

export function SubjectEditorModal({
  initialSubject,
  nextCodeSuggestion = 'MDV-07',
  onClose,
  onSaved,
  onDeleted,
}: SubjectEditorModalProps) {
  const isEditing = Boolean(initialSubject);

  const [name, setName] = useState(initialSubject?.name ?? '');
  const [slug, setSlug] = useState(initialSubject?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [code, setCode] = useState(initialSubject?.code ?? nextCodeSuggestion);
  const [focusArea, setFocusArea] = useState(initialSubject?.focusArea ?? '');
  const [status, setStatus] = useState<SubjectStatus>(initialSubject?.status ?? 'active');
  const [shortDescription, setShortDescription] = useState(
    initialSubject?.shortDescription ?? '',
  );
  const [description, setDescription] = useState(initialSubject?.description ?? '');
  const [technologiesText, setTechnologiesText] = useState(
    initialSubject?.technologies.join(', ') ?? '',
  );

  const [accent, setAccent] = useState(initialSubject?.theme.accent ?? '#A78BFA');
  const [pattern, setPattern] = useState<SubjectPattern>(
    initialSubject?.theme.pattern ?? 'grid',
  );
  const [icon, setIcon] = useState<SubjectIconKey>(
    initialSubject?.theme.icon ?? 'sparkles',
  );
  const [badgeLabel, setBadgeLabel] = useState(
    initialSubject?.theme.badgeLabel ?? '',
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanSlug = slugify(slug || name);
    if (!name.trim() || !cleanSlug) {
      setError('El nombre y el slug de la asignatura son obligatorios.');
      return;
    }

    const technologies = technologiesText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const subjectPayload: Subject = {
      slug: cleanSlug,
      code: code.trim() || nextCodeSuggestion,
      name: name.trim(),
      shortDescription: shortDescription.trim() || description.trim(),
      description: description.trim() || shortDescription.trim(),
      focusArea: focusArea.trim() || badgeLabel.trim() || 'Asignatura del Máster',
      status,
      technologies,
      theme: {
        ...hexToThemeColors(accent),
        pattern,
        icon,
        badgeLabel: badgeLabel.trim() || code.trim() || 'Módulo',
      },
      projects: initialSubject?.projects ?? [],
    };

    try {
      setSaving(true);
      await saveSubjectToDisk(subjectPayload, initialSubject?.slug);
      onSaved(cleanSlug);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar la asignatura.');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initialSubject) return;
    const confirmed = window.confirm(
      `¿Eliminar la asignatura "${initialSubject.name}" y su archivo src/data/subjects/${initialSubject.slug}.ts?`,
    );
    if (!confirmed) return;

    try {
      setSaving(true);
      await deleteSubjectFromDisk(initialSubject.slug);
      onDeleted?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar la asignatura.');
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
            <span className={styles.devTag}>Local Studio · Solo localhost</span>
            <h2 className={styles.title}>
              {isEditing ? `Editar asignatura` : 'Nueva asignatura'}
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
            <span className={styles.sectionTitle}>Información general</span>
            <div className={styles.row2}>
              <label className={styles.field}>
                <span className={styles.label}>Nombre de la asignatura *</span>
                <input
                  className={styles.input}
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Ej. Gráficos Avanzados"
                  required
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Slug (URL y archivo .ts) *</span>
                <input
                  className={styles.input}
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugify(e.target.value));
                  }}
                  placeholder="graficos-avanzados"
                  required
                />
              </label>
            </div>

            <div className={styles.row3}>
              <label className={styles.field}>
                <span className={styles.label}>Código</span>
                <input
                  className={styles.input}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="MDV-07"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Enfoque principal</span>
                <input
                  className={styles.input}
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  placeholder="Shaders · GLSL & Render"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Estado</span>
                <select
                  className={styles.select}
                  value={status}
                  onChange={(e) => setStatus(e.target.value as SubjectStatus)}
                >
                  <option value="active">En curso</option>
                  <option value="completed">Completada</option>
                  <option value="upcoming">Próximamente</option>
                </select>
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.label}>Descripción corta (tarjeta del HUB)</span>
              <textarea
                className={styles.textarea}
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Resumen breve de lo que se trabaja en la asignatura..."
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Descripción completa (página de asignatura)</span>
              <textarea
                className={styles.textarea}
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descripción detallada de contenidos, herramientas y objetivos..."
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Tecnologías (separadas por comas)</span>
              <input
                className={styles.input}
                value={technologiesText}
                onChange={(e) => setTechnologiesText(e.target.value)}
                placeholder="C#, .NET, Silk.NET, OpenGL, GLSL"
              />
            </label>
          </div>

          <div className={styles.section}>
            <span className={styles.sectionTitle}>Aspecto temático personalizado</span>

            <div className={styles.field}>
              <span className={styles.label}>Color de acento</span>
              <div className={styles.swatches}>
                {ACCENT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`${styles.swatch} ${
                      accent.toUpperCase() === preset.toUpperCase()
                        ? styles.swatchActive
                        : ''
                    }`}
                    style={{ backgroundColor: preset }}
                    onClick={() => setAccent(preset)}
                    aria-label={`Color ${preset}`}
                  />
                ))}
                <input
                  type="color"
                  className={styles.colorInput}
                  value={accent}
                  onChange={(e) => setAccent(e.target.value)}
                  title="Elegir color personalizado"
                />
                <span className={styles.hint}>{accent.toUpperCase()}</span>
              </div>
            </div>

            <div className={styles.row3}>
              <label className={styles.field}>
                <span className={styles.label}>Patrón de fondo</span>
                <select
                  className={styles.select}
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value as SubjectPattern)}
                >
                  {PATTERNS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Icono</span>
                <select
                  className={styles.select}
                  value={icon}
                  onChange={(e) => setIcon(e.target.value as SubjectIconKey)}
                >
                  {ICONS.map((ic) => (
                    <option key={ic.value} value={ic.value}>
                      {ic.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Etiqueta temática</span>
                <input
                  className={styles.input}
                  value={badgeLabel}
                  onChange={(e) => setBadgeLabel(e.target.value)}
                  placeholder="Ej. Unreal Engine 5"
                />
              </label>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          {isEditing && (
            <button
              type="button"
              className={`${styles.smallBtn} ${styles.dangerBtn}`}
              onClick={handleDelete}
              disabled={saving}
            >
              <Trash2 size={14} /> Eliminar asignatura
            </button>
          )}
          <div className={styles.footerRight}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className={styles.saveBtn} disabled={saving}>
              <Save size={15} />
              {saving ? 'Guardando archivo .ts...' : 'Guardar asignatura'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
