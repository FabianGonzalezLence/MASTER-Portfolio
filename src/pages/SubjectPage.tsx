import { lazy, Suspense, useState } from 'react';
import { ArrowLeft, Pencil, Plus } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { SubjectIcon } from '../components/common/SubjectIcon';
import { EmptyProjectsState } from '../components/subject/EmptyProjectsState';
import { ProjectCard } from '../components/subject/ProjectCard';
import { getSubjectBySlug } from '../data/subjects';
import { getPatternClass, getSubjectThemeStyle } from '../utils/theme';
import { NotFoundPage } from './NotFoundPage';
import styles from './SubjectPage.module.css';

const SubjectEditorModal = import.meta.env.DEV
  ? lazy(() =>
      import('../studio/SubjectEditorModal').then((m) => ({
        default: m.SubjectEditorModal,
      })),
    )
  : null;

const ProjectEditorModal = import.meta.env.DEV
  ? lazy(() =>
      import('../studio/ProjectEditorModal').then((m) => ({
        default: m.ProjectEditorModal,
      })),
    )
  : null;

export function SubjectPage() {
  const { subjectSlug } = useParams();
  const navigate = useNavigate();
  const subject = getSubjectBySlug(subjectSlug);

  const [editingSubject, setEditingSubject] = useState(false);
  const [creatingProject, setCreatingProject] = useState(false);

  if (!subject) {
    return <NotFoundPage />;
  }

  return (
    <div style={getSubjectThemeStyle(subject.theme)}>
      <div className={styles.topBar}>
        <Link to="/" className={styles.breadcrumb}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Volver al HUB de asignaturas</span>
        </Link>

        {import.meta.env.DEV && (
          <div className={styles.devToolbar}>
            <button
              type="button"
              className={styles.devBtn}
              onClick={() => setEditingSubject(true)}
            >
              <Pencil size={14} aria-hidden="true" />
              <span>Editar asignatura</span>
            </button>
            <button
              type="button"
              className={`${styles.devBtn} ${styles.devBtnPrimary}`}
              onClick={() => setCreatingProject(true)}
            >
              <Plus size={15} aria-hidden="true" />
              <span>Nuevo proyecto</span>
            </button>
          </div>
        )}
      </div>

      <section
        className={`${styles.hero} ${getPatternClass(subject.theme.pattern)}`}
        aria-labelledby="subject-title"
      >
        <div className={styles.heroContent}>
          <div className={styles.heroTop}>
            <span className={styles.iconBox}>
              <SubjectIcon name={subject.theme.icon} size={24} />
            </span>
            <span className={styles.codePill}>{subject.code}</span>
            <span className={styles.domainPill}>{subject.theme.badgeLabel}</span>
          </div>

          <h1 id="subject-title" className={styles.title}>
            {subject.name}
          </h1>
          <p className={styles.focus}>{subject.focusArea}</p>
          <p className={styles.description}>{subject.description}</p>

          <div className={styles.techRow}>
            {subject.technologies.map((tech) => (
              <span key={tech} className={styles.techTag}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="projects-heading">
        <div className={styles.projectsHeader}>
          <h2 id="projects-heading" className={styles.projectsTitle}>
            Proyectos y prácticas
          </h2>
          <span className={styles.projectsCount}>
            {subject.projects.length}{' '}
            {subject.projects.length === 1 ? 'proyecto' : 'proyectos'}
          </span>
        </div>

        {subject.projects.length > 0 ? (
          <div className={styles.grid}>
            {subject.projects.map((project) => (
              <ProjectCard key={project.slug} subject={subject} project={project} />
            ))}
          </div>
        ) : (
          <EmptyProjectsState subject={subject} />
        )}
      </section>

      {import.meta.env.DEV && SubjectEditorModal && editingSubject && (
        <Suspense fallback={null}>
          <SubjectEditorModal
            initialSubject={subject}
            onClose={() => setEditingSubject(false)}
            onSaved={(newSlug) => {
              setEditingSubject(false);
              if (newSlug !== subject.slug) {
                navigate(`/asignatura/${newSlug}`, { replace: true });
              }
            }}
            onDeleted={() => {
              setEditingSubject(false);
              navigate('/', { replace: true });
            }}
          />
        </Suspense>
      )}

      {import.meta.env.DEV && ProjectEditorModal && creatingProject && (
        <Suspense fallback={null}>
          <ProjectEditorModal
            subject={subject}
            onClose={() => setCreatingProject(false)}
            onSaved={(projectSlug) => {
              setCreatingProject(false);
              navigate(`/asignatura/${subject.slug}/${projectSlug}`);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
