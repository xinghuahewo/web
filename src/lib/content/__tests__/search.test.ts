import { describe, expect, test, vi } from 'vitest';

const mockCollection = {
  notes: [
    {
      kind: 'note' as const,
      slug: 'weekly-fragment-001',
      title: 'Weekly fragment',
      summary: 'Field notes from the personal site lab',
      tags: ['lab-notes'],
      draft: false,
      body: 'A short update from the lab notebook.',
      date: '2026-04-07',
      project: 'personal-site-lab'
    },
    {
      kind: 'note' as const,
      slug: 'weekly-fragment-hidden',
      title: 'Hidden draft',
      summary: 'Should never appear in public search',
      tags: ['draft'],
      draft: true,
      body: 'This hidden draft must stay out of the index.',
      date: '2026-04-06'
    }
  ],
  essays: [
    {
      kind: 'essay' as const,
      slug: 'building-a-personal-lab',
      title: 'Building a personal lab',
      summary: 'Why the lab format supports long-term writing',
      tags: ['writing-systems'],
      draft: false,
      body: 'Publishing rough notes first helps ideas compound over time.',
      date: '2026-04-07',
      series: 'building-in-public',
      project: 'personal-site-lab'
    }
  ],
  projects: [
    {
      kind: 'project' as const,
      slug: 'personal-site-lab',
      title: 'Personal site lab',
      summary: 'An experiment in publishing and revisiting content',
      tags: ['site-design'],
      draft: false,
      body: 'This project explores content discovery systems.',
      status: 'active' as const,
      startedAt: '2026-04-07',
      updatedAt: '2026-04-07',
      featured: true,
      links: []
    }
  ],
  pages: [
    {
      kind: 'page' as const,
      slug: 'about',
      title: 'About',
      summary: 'About this site',
      tags: [],
      draft: false,
      body: 'Static page content.'
    }
  ]
};

vi.mock('../loaders', () => ({
  loadAllContent: () => mockCollection
}));

import { buildSearchIndex, searchContent } from '../search';

describe('search content', () => {
  test('excludes draft content from the search index', () => {
    const index = buildSearchIndex();

    expect(index.some((item) => item.slug === 'weekly-fragment-hidden')).toBe(false);
  });

  test('matches title fields', () => {
    expect(searchContent('personal site')[0]?.slug).toBe('personal-site-lab');
  });

  test('matches summary and tags fields', () => {
    expect(searchContent('long-term writing')[0]?.slug).toBe('building-a-personal-lab');
    expect(searchContent('lab-notes')[0]?.slug).toBe('weekly-fragment-001');
  });

  test('matches body fields', () => {
    expect(searchContent('compound over time')[0]?.slug).toBe('building-a-personal-lab');
  });
});
