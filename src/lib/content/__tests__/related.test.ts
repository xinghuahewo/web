import { describe, expect, test, vi } from 'vitest';

const mockContent = [
  {
    kind: 'essay' as const,
    slug: 'current-entry',
    title: 'Current entry',
    summary: 'Current',
    tags: ['shared-tag', 'tag-2', 'tag-3', 'tag-4', 'tag-5', 'tag-6', 'tag-7'],
    draft: false,
    body: 'Current body',
    date: '2026-04-10',
    series: 'series-a',
    project: 'project-a'
  },
  {
    kind: 'essay' as const,
    slug: 'same-series',
    title: 'Same series',
    summary: 'Series match',
    tags: [],
    draft: false,
    body: 'Body',
    date: '2026-04-09',
    series: 'series-a'
  },
  {
    kind: 'note' as const,
    slug: 'same-project',
    title: 'Same project',
    summary: 'Project match',
    tags: [],
    draft: false,
    body: 'Body',
    date: '2026-04-08',
    project: 'project-a'
  },
  {
    kind: 'project' as const,
    slug: 'many-tags',
    title: 'Many tags',
    summary: 'Lots of tag overlap',
    tags: ['shared-tag', 'tag-2', 'tag-3', 'tag-4', 'tag-5', 'tag-6', 'tag-7'],
    draft: false,
    body: 'Body',
    status: 'active' as const,
    startedAt: '2026-04-01',
    updatedAt: '2026-04-12',
    featured: false,
    links: []
  },
  {
    kind: 'project' as const,
    slug: 'same-tag',
    title: 'Same tag',
    summary: 'Tag match',
    tags: ['shared-tag'],
    draft: false,
    body: 'Body',
    status: 'active' as const,
    startedAt: '2026-04-01',
    updatedAt: '2026-04-07',
    featured: false,
    links: []
  },
  {
    kind: 'note' as const,
    slug: 'recent-fallback',
    title: 'Recent fallback',
    summary: 'Fallback',
    tags: [],
    draft: false,
    body: 'Body',
    date: '2026-04-11'
  }
];

vi.mock('../queries', () => ({
  getAllPublicContent: () => mockContent
}));

import { getRelatedContent } from '../related';

describe('getRelatedContent', () => {
  test('sorts related items by series then project then tags then fallback recency', () => {
    const related = getRelatedContent('current-entry', 'essay');

    expect(related.map((item) => item.slug)).toEqual(['same-series', 'same-project', 'many-tags']);
    expect(related.every((item) => item.slug !== 'current-entry')).toBe(true);
  });
});
