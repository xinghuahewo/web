import path from 'node:path';

const CONTENT_ROOT = path.join(process.cwd(), 'content');

export const contentPaths = {
  root: CONTENT_ROOT,
  notes: path.join(CONTENT_ROOT, 'notes'),
  essays: path.join(CONTENT_ROOT, 'essays'),
  projects: path.join(CONTENT_ROOT, 'projects'),
  pages: path.join(CONTENT_ROOT, 'pages')
} as const;
