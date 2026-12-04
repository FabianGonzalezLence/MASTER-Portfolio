import fs from 'node:fs/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';
import type { Subject } from '../src/types/portfolio';

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ALLOWED_MEDIA_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.svg',
  '.mp4',
  '.webm',
  '.mov',
  '.pdf',
  '.zip',
]);
const MAX_JSON_BYTES = 10 * 1024 * 1024; // 10 MB for JSON metadata

const MEDIA_MIME_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
};

function isLocalRequest(req: IncomingMessage): boolean {
  const addr = req.socket.remoteAddress ?? '';
  return addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody<T>(req: IncomingMessage): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;

    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_JSON_BYTES) {
        reject(new Error('El payload JSON excede el límite permitido.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8');
        resolve(JSON.parse(raw) as T);
      } catch {
        reject(new Error('JSON inválido en la petición.'));
      }
    });

    req.on('error', reject);
  });
}

function slugToExportName(slug: string): string {
  const camel = slug.replace(/-([a-z0-9])/g, (_, char: string) => char.toUpperCase());
  return /^[a-zA-Z_$]/.test(camel) ? camel : `subject_${camel}`;
}

function sanitizeFileName(rawName: string): string {
  const ext = path.extname(rawName).toLowerCase();
  const base = path
    .basename(rawName, path.extname(rawName))
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'archivo';

  return `${base}${ext}`;
}

function formatSubjectFile(exportName: string, subject: Subject): string {
  const serialized = JSON.stringify(subject, null, 2);
  return `import type { Subject } from '../../types/portfolio';\n\nexport const ${exportName}: Subject = ${serialized};\n`;
}

async function getOrderedSubjectEntries(
  subjectsDir: string,
  orderedSlugsHint?: string[],
): Promise<Array<{ slug: string; exportName: string }>> {
  const files = await fs.readdir(subjectsDir);
  const tsFiles = files.filter(
    (f) => f.endsWith('.ts') && f !== 'index.ts' && !f.startsWith('_'),
  );

  const exportMap = new Map<string, string>();
  for (const file of tsFiles) {
    const slug = file.replace(/\.ts$/, '');
    const content = await fs.readFile(path.join(subjectsDir, file), 'utf-8');
    const match = content.match(/export\s+const\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:\s*Subject/);
    exportMap.set(slug, match?.[1] ?? slugToExportName(slug));
  }

  // Extract current order from existing index.ts
  let existingOrder: string[] = [];
  if (orderedSlugsHint && orderedSlugsHint.length > 0) {
    existingOrder = orderedSlugsHint;
  } else {
    try {
      const indexContent = await fs.readFile(path.join(subjectsDir, 'index.ts'), 'utf-8');
      const importRegex = /from\s+['"]\.\/([^'"]+)['"]/g;
      let m: RegExpExecArray | null;
      while ((m = importRegex.exec(indexContent)) !== null) {
        if (m[1]) existingOrder.push(m[1]);
      }
    } catch {
      existingOrder = [];
    }
  }

  const orderedSlugs: string[] = [];
  for (const slug of existingOrder) {
    if (exportMap.has(slug) && !orderedSlugs.includes(slug)) {
      orderedSlugs.push(slug);
    }
  }
  for (const slug of exportMap.keys()) {
    if (!orderedSlugs.includes(slug)) {
      orderedSlugs.push(slug);
    }
  }

  return orderedSlugs.map((slug) => ({
    slug,
    exportName: exportMap.get(slug)!,
  }));
}

async function regenerateIndexFile(
  subjectsDir: string,
  orderedSlugsHint?: string[],
): Promise<void> {
  const entries = await getOrderedSubjectEntries(subjectsDir, orderedSlugsHint);

  const imports = entries
    .map((e) => `import { ${e.exportName} } from './${e.slug}';`)
    .join('\n');

  const arrayItems = entries.map((e) => `  ${e.exportName},`).join('\n');

  const content = `import type { Project, Subject } from '../../types/portfolio';
${imports}

/**
 * Registro central de asignaturas mostradas en el HUB.
 * Actualizado automáticamente por el editor local o editado a mano.
 */
export const subjects: readonly Subject[] = [
${arrayItems}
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
`;

  await fs.writeFile(path.join(subjectsDir, 'index.ts'), content, 'utf-8');
}

function validateSubjectPayload(subject: Subject): string | null {
  if (!subject || typeof subject !== 'object') return 'Datos de asignatura inválidos.';
  if (!SLUG_REGEX.test(subject.slug)) {
    return 'El slug de la asignatura solo puede contener letras minúsculas, números y guiones.';
  }
  if (!subject.name.trim()) return 'El nombre de la asignatura es obligatorio.';
  if (!Array.isArray(subject.projects)) return 'La lista de proyectos es inválida.';

  const seenProjectSlugs = new Set<string>();
  for (const project of subject.projects) {
    if (!SLUG_REGEX.test(project.slug)) {
      return `Slug de proyecto inválido: "${project.slug}". Usa solo minúsculas, números y guiones.`;
    }
    if (seenProjectSlugs.has(project.slug)) {
      return `Hay dos proyectos con el mismo slug: "${project.slug}".`;
    }
    seenProjectSlugs.add(project.slug);
  }
  return null;
}

/**
 * Dev-only Vite plugin providing a local filesystem CMS API at `/__local-cms/*`.
 * Only runs in `vite` dev server (`configureServer`) — completely absent in production builds.
 */
export function localCmsPlugin(): Plugin {
  return {
    name: 'local-cms-dev-only',
    apply: 'serve',
    configureServer(server) {
      const rootDir = server.config.root;
      const subjectsDir = path.join(rootDir, 'src', 'data', 'subjects');
      const mediaRootDir = path.join(rootDir, 'public', 'media');

      server.middlewares.use(async (req, res, next) => {
        if (!req.url) return next();

        const url = new URL(req.url, 'http://localhost');

        // Serve all local media under /media/* directly from disk (with HTTP 206 Range support).
        // This ensures newly uploaded images, videos, and PDFs load immediately in dev even though
        // `public/media/**` is ignored by chokidar to prevent Windows EBUSY crashes.
        if (
          (req.method === 'GET' || req.method === 'HEAD') &&
          url.pathname.startsWith('/media/')
        ) {
          const ext = path.extname(url.pathname).toLowerCase();
          const mimeType = MEDIA_MIME_TYPES[ext];
          if (mimeType) {
            try {
              const decodedRel = decodeURIComponent(url.pathname.replace(/^\/+/, ''));
              const filePath = path.resolve(rootDir, 'public', decodedRel);
              if (!filePath.startsWith(mediaRootDir)) {
                return next();
              }

              const stat = await fs.stat(filePath);
              const fileSize = stat.size;
              const rangeHeader = req.headers.range;

              res.setHeader('Content-Type', mimeType);
              res.setHeader('Accept-Ranges', 'bytes');

              if (rangeHeader) {
                const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
                if (!match) {
                  res.statusCode = 416;
                  res.setHeader('Content-Range', `bytes */${fileSize}`);
                  res.end();
                  return;
                }

                const start = match[1] ? Number.parseInt(match[1], 10) : 0;
                const end = match[2]
                  ? Math.min(Number.parseInt(match[2], 10), fileSize - 1)
                  : fileSize - 1;

                if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= fileSize) {
                  res.statusCode = 416;
                  res.setHeader('Content-Range', `bytes */${fileSize}`);
                  res.end();
                  return;
                }

                res.statusCode = 206;
                res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSize}`);
                res.setHeader('Content-Length', String(end - start + 1));

                if (req.method === 'HEAD') {
                  res.end();
                  return;
                }

                createReadStream(filePath, { start, end }).pipe(res);
                return;
              }

              res.statusCode = 200;
              res.setHeader('Content-Length', String(fileSize));
              if (req.method === 'HEAD') {
                res.end();
                return;
              }

              createReadStream(filePath).pipe(res);
              return;
            } catch {
              return next();
            }
          }
        }

        if (!url.pathname.startsWith('/__local-cms/')) {
          return next();
        }

        if (!isLocalRequest(req)) {
          sendJson(res, 403, { error: 'El editor local solo está disponible desde localhost.' });
          return;
        }

        try {
          // POST /__local-cms/subject -> create or update a subject (and its projects)
          if (req.method === 'POST' && url.pathname === '/__local-cms/subject') {
            const body = await readJsonBody<{ subject: Subject; previousSlug?: string }>(req);
            const validationError = validateSubjectPayload(body.subject);
            if (validationError) {
              sendJson(res, 400, { error: validationError });
              return;
            }

            const { subject, previousSlug } = body;
            const exportName = slugToExportName(subject.slug);
            const targetFile = path.join(subjectsDir, `${subject.slug}.ts`);

            // Preserve order when renaming a slug
            let orderedSlugsHint: string[] | undefined;
            if (previousSlug && previousSlug !== subject.slug && SLUG_REGEX.test(previousSlug)) {
              const current = await getOrderedSubjectEntries(subjectsDir);
              orderedSlugsHint = current.map((e) =>
                e.slug === previousSlug ? subject.slug : e.slug,
              );
              const oldFile = path.join(subjectsDir, `${previousSlug}.ts`);
              await fs.rm(oldFile, { force: true });
            }

            await fs.writeFile(targetFile, formatSubjectFile(exportName, subject), 'utf-8');
            await regenerateIndexFile(subjectsDir, orderedSlugsHint);

            sendJson(res, 200, { ok: true, slug: subject.slug });
            return;
          }

          // DELETE /__local-cms/subject/:slug -> delete a subject file
          if (req.method === 'DELETE' && url.pathname.startsWith('/__local-cms/subject/')) {
            const slug = decodeURIComponent(url.pathname.slice('/__local-cms/subject/'.length));
            if (!SLUG_REGEX.test(slug)) {
              sendJson(res, 400, { error: 'Slug inválido.' });
              return;
            }

            const targetFile = path.join(subjectsDir, `${slug}.ts`);
            await fs.rm(targetFile, { force: true });
            await regenerateIndexFile(subjectsDir);

            sendJson(res, 200, { ok: true, deleted: slug });
            return;
          }

          // POST /__local-cms/media?subject=...&project=...&file=...
          // Streams raw binary file directly to public/media/<subject>/<project>/<file>
          if (req.method === 'POST' && url.pathname === '/__local-cms/media') {
            const subjectSlug = url.searchParams.get('subject') ?? '';
            const projectSlug = url.searchParams.get('project') ?? '';
            const rawFileName = url.searchParams.get('file') ?? '';

            if (!SLUG_REGEX.test(subjectSlug) || !SLUG_REGEX.test(projectSlug)) {
              sendJson(res, 400, { error: 'Slug de asignatura o proyecto inválido.' });
              return;
            }

            const safeName = sanitizeFileName(rawFileName);
            const ext = path.extname(safeName).toLowerCase();
            if (!ALLOWED_MEDIA_EXTENSIONS.has(ext)) {
              sendJson(res, 400, {
                error: `Extensión "${ext}" no permitida. Usa imágenes, vídeo (.mp4/.webm/.mov), .pdf o .zip.`,
              });
              return;
            }

            const targetDir = path.join(mediaRootDir, subjectSlug, projectSlug);
            await fs.mkdir(targetDir, { recursive: true });
            const targetPath = path.join(targetDir, safeName);

            // Extra path traversal guard
            if (!targetPath.startsWith(mediaRootDir)) {
              sendJson(res, 400, { error: 'Ruta de destino inválida.' });
              return;
            }

            await pipeline(req, createWriteStream(targetPath));
            const relativePath = `media/${subjectSlug}/${projectSlug}/${safeName}`;

            sendJson(res, 200, { ok: true, path: relativePath });
            return;
          }

          sendJson(res, 404, { error: 'Endpoint no encontrado.' });
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Error interno del servidor local.';
          sendJson(res, 500, { error: message });
        }
      });
    },
  };
}
