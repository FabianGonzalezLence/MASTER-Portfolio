import type { Project, Subject } from '../../types/portfolio';
import { disenoDeVideojuegos } from './diseno-de-videojuegos';
import { motoresYSistemas } from './motores-y-sistemas';
import { fundamentosDesarrollo } from './fundamentos-desarrollo';
import { programacionOptimizada } from './programacion-optimizada';
import { produccionDeVideojuegos } from './produccion-de-videojuegos';
import { inteligenciaArtificial } from './inteligencia-artificial';

/**
 * Registro central de asignaturas mostradas en el HUB.
 * Actualizado automáticamente por el editor local o editado a mano.
 */
export const subjects: readonly Subject[] = [
  disenoDeVideojuegos,
  motoresYSistemas,
  fundamentosDesarrollo,
  programacionOptimizada,
  produccionDeVideojuegos,
  inteligenciaArtificial,
];

export function getSubjectBySlug(slug: string | undefined): Subject | undefined {
  if (!slug) return undefined;
  return subjects.find((subject) => subject.slug === slug);
}

export function getProjectBySlug(
  subjectSlug: string | undefined,
  projectSlug: string | undefined,
): { subject: Subject; project: Project } | undefined {
  const subject = getSubjectBySlug(subjectSlug);
  if (!subject || !projectSlug) return undefined;

  const project = subject.projects.find((item) => item.slug === projectSlug);
  if (!project) return undefined;

  return { subject, project };
}

export function getPortfolioStats() {
  const totalSubjects = subjects.length;
  const totalProjects = subjects.reduce((acc, s) => acc + s.projects.length, 0);
  const techSet = new Set<string>();

  for (const subject of subjects) {
    for (const tech of subject.technologies) {
      techSet.add(tech);
    }
    for (const project of subject.projects) {
      for (const tag of project.tags) {
        techSet.add(tag);
      }
    }
  }

  return {
    totalSubjects,
    totalProjects,
    totalTechnologies: techSet.size,
  };
}
