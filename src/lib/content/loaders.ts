import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';

import type { ContentCollection, Essay, Note, PageContent, Project } from '@/types/content';

import { contentPaths } from './paths';
import {
  essaySchema,
  normalizeTags,
  noteSchema,
  pageSchema,
  projectSchema
} from './schema';

function readDirectory(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  return fs
    .readdirSync(dirPath)
    .filter((fileName) => fileName.endsWith('.mdx'))
    .sort((left, right) => left.localeCompare(right));
}

function parseFile<T extends object>(
  dirPath: string,
  fileName: string,
  parser: { parse: (value: unknown) => T }
) {
  const fullPath = path.join(dirPath, fileName);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(raw);
  const parsed = parser.parse(data);

  return {
    ...parsed,
    slug: fileName.replace(/\.mdx$/, ''),
    body: content.trim(),
    tags: 'tags' in parsed && Array.isArray(parsed.tags) ? normalizeTags(parsed.tags) : []
  };
}

function loadNotes(): Note[] {
  return readDirectory(contentPaths.notes).map((fileName) => ({
    kind: 'note',
    ...parseFile(contentPaths.notes, fileName, noteSchema)
  }));
}

function loadEssays(): Essay[] {
  return readDirectory(contentPaths.essays).map((fileName) => ({
    kind: 'essay',
    ...parseFile(contentPaths.essays, fileName, essaySchema)
  }));
}

function loadProjects(): Project[] {
  return readDirectory(contentPaths.projects).map((fileName) => ({
    kind: 'project',
    ...parseFile(contentPaths.projects, fileName, projectSchema)
  }));
}

function loadPages(): PageContent[] {
  return readDirectory(contentPaths.pages).map((fileName) => ({
    kind: 'page',
    ...parseFile(contentPaths.pages, fileName, pageSchema)
  }));
}

export const loadAllContent = cache<() => ContentCollection>(() => ({
  notes: loadNotes(),
  essays: loadEssays(),
  projects: loadProjects(),
  pages: loadPages()
}));
