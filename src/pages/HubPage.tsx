import { lazy, Suspense, useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Hero } from '../components/hub/Hero';
import { SubjectCard } from '../components/hub/SubjectCard';
import { subjects } from '../data/subjects';
import styles from './HubPage.module.css';

const SubjectEditorModal = import.meta.env.DEV
  ? lazy(() =>
      import('../studio/SubjectEditorModal').then((m) => ({
        default: m.SubjectEditorModal,
      })),
    )
  : null;

export function HubPage() {
  const [query, setQuery] = useState('');
  const [creatingSubject, setCreatingSubject] = useState(false);
  const navigate = useNavigate();

  const filteredSubjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return subjects;

    return subjects.filter((subject) => {
      const haystack = [
        subject.name,
        subject.code,
        subject.focusArea,
        subject.shortDescription,
        ...subject.technologies,
        ...subject.projects.map((p) => p.title),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [query]);

  const nextCodeSuggestion = `MDV-${String(subjects.length + 1).padStart(2, '0')}`;

  return (
    <div>
      <Hero />

      <section aria-labelledby="subjects-heading">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleWrap}>
            <span className={styles.sectionEyebrow}>HUB de Asignaturas</span>
            <h2 id="subjects-heading" className={styles.sectionTitle}>
              Módulos del Máster
            </h2>
          </div>

          <div className={styles.headerControls}>
            <div className={styles.searchWrap}>
              <Search size={16} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrar por asignatura o tecnología (UE5, Unity, OpenGL...)"
                className={styles.searchInput}
                aria-label="Filtrar asignaturas"
              />
            </div>

            {import.meta.env.DEV && (
              <button
                type="button"
                className={styles.devAddBtn}
                onClick={() => setCreatingSubject(true)}
              >
                <Plus size={16} aria-hidden="true" />
                <span>Nueva asignatura</span>
              </button>
            )}
          </div>
        </div>

        {filteredSubjects.length > 0 ? (
          <div className={styles.grid}>
            {filteredSubjects.map((subject) => (
              <SubjectCard key={subject.slug} subject={subject} />
            ))}
          </div>
        ) : (
          <div className={styles.emptySearch}>
            <p>No se encontraron asignaturas que coincidan con "{query}".</p>
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() => setQuery('')}
            >
              Mostrar todas las asignaturas
            </button>
          </div>
        )}
      </section>

      {import.meta.env.DEV && SubjectEditorModal && creatingSubject && (
        <Suspense fallback={null}>
          <SubjectEditorModal
            nextCodeSuggestion={nextCodeSuggestion}
            onClose={() => setCreatingSubject(false)}
            onSaved={(slug) => {
              setCreatingSubject(false);
              navigate(`/asignatura/${slug}`);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
