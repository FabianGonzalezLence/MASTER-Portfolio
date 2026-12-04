import { lazy, Suspense, useState } from 'react';
import { Calendar, ChevronRight, Layers, Pencil, User } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { SubjectIcon } from '../components/common/SubjectIcon';
import { MediaGallery } from '../components/project/MediaGallery';
import { ResourceLinks } from '../components/project/ResourceLinks';
import { getProjectBySlug } from '../data/subjects';
import type { Project } from '../types/portfolio';
import { getSubjectThemeStyle } from '../utils/theme';
import { NotFoundPage } from './NotFoundPage';
import styles from './ProjectPage.module.css';

const ProjectEditorModal = import.meta.env.DEV
  ? lazy(() =>
      import('../studio/ProjectEditorModal').then((m) => ({
        default: m.ProjectEditorModal,
      })),
    )
  : null;

const STATUS_LABELS: Record<NonNullable<Project['status']>, string> = {
  completed: 'Completado',
  'in-progress': 'En desarrollo',
  prototype: 'Prototipo',
};

export function ProjectPage() {
  const { subjectSlug, projectSlug } = useParams();
  const navigate = useNavigate();
  const match = getProjectBySlug(subjectSlug, projectSlug);
  const [editingProject, setEditingProject] = useState(false);

  if (!match) {
    return <NotFoundPage />;
  }

  const { subject, project } = match;

  return (
    <div style={getSubjectThemeStyle(subject.theme)}>
      <div className={styles.topBar}>
        <nav className={styles.breadcrumbs} aria-label="Ruta de navegación">
          <Link to="/" className={styles.crumbLink}>
            HUB
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to={`/asignatura/${subject.slug}`} className={styles.crumbLink}>
            {subject.name}
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className={styles.crumbCurrent}>{project.title}</span>
        </nav>

        {import.meta.env.DEV && (
          <button
            type="button"
            className={styles.devEditBtn}
            onClick={() => setEditingProject(true)}
          >
            <Pencil size={14} aria-hidden="true" />
            <span>Editar proyecto</span>
          </button>
        )}
      </div>

      <header className={styles.header}>
        <span className={styles.subjectTag}>
          <SubjectIcon name={subject.theme.icon} size={14} />
          <span>
            {subject.code} · {subject.theme.badgeLabel}
          </span>
        </span>
        <h1 className={styles.title}>{project.title}</h1>
        {project.subtitle && <p className={styles.subtitle}>{project.subtitle}</p>}
      </header>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          {project.media.length > 0 && <MediaGallery items={project.media} />}

          <section className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>Descripción del proyecto</h2>
            <div className={styles.paragraphs}>
              {project.description.length > 0 ? (
                project.description.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))
              ) : (
                <p>{project.summary}</p>
              )}
            </div>
          </section>

          {project.highlights && project.highlights.length > 0 && (
            <section className={styles.sectionCard}>
              <h2 className={styles.sectionTitle}>Aspectos técnicos destacados</h2>
              <ul className={styles.highlights}>
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className={styles.sidebar}>
          {project.links.length > 0 && (
            <div className={styles.sideCard}>
              <h2 className={styles.sideTitle}>Material y enlaces</h2>
              <ResourceLinks links={project.links} />
            </div>
          )}

          <div className={styles.sideCard}>
            <h2 className={styles.sideTitle}>Ficha técnica</h2>
            <div className={styles.metaList}>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>
                  <Calendar size={14} aria-hidden="true" /> Fecha
                </span>
                <span className={styles.metaVal}>{project.date}</span>
              </div>

              {project.role && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>
                    <User size={14} aria-hidden="true" /> Rol
                  </span>
                  <span className={styles.metaVal}>{project.role}</span>
                </div>
              )}

              {project.status && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>
                    <Layers size={14} aria-hidden="true" /> Estado
                  </span>
                  <span className={styles.metaVal}>{STATUS_LABELS[project.status]}</span>
                </div>
              )}
            </div>

            {project.tags.length > 0 && (
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {import.meta.env.DEV && ProjectEditorModal && editingProject && (
        <Suspense fallback={null}>
          <ProjectEditorModal
            subject={subject}
            initialProject={project}
            onClose={() => setEditingProject(false)}
            onSaved={(newProjectSlug) => {
              setEditingProject(false);
              if (newProjectSlug !== project.slug) {
                navigate(`/asignatura/${subject.slug}/${newProjectSlug}`, {
                  replace: true,
                });
              }
            }}
            onDeleted={() => {
              setEditingProject(false);
              navigate(`/asignatura/${subject.slug}`, { replace: true });
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
