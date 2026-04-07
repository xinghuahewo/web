import { describe, expect, test, vi } from 'vitest';

const mockCollection = {
  notes: [
    {
      kind: 'note' as const,
      slug: 'public-note',
      title: 'Public note',
      summary: 'A public note',
      tags: [],
      draft: false,
      body: 'Body',
      date: '2026-04-08'
    },
    {
      kind: 'note' as const,
      slug: 'draft-note',
      title: 'Draft note',
      summary: 'A draft note',
      tags: [],
      draft: true,
      body: 'Body',
      date: '2026-04-09'
    }
  ],
  essays: [
    {
      kind: 'essay' as const,
      slug: 'public-essay',
      title: 'Public essay',
      summary: 'A public essay',
      tags: [],
      draft: false,
      body: 'Body',
      date: '2026-04-07'
    }
  ],
  projects: [
    {
      kind: 'project' as const,
      slug: 'public-project',
      title: 'Public project',
      summary: 'A public project',
      tags: [],
      draft: false,
      body: 'Body',
      status: 'active' as const,
      startedAt: '2026-04-01',
      updatedAt: '2026-04-10',
      featured: true,
      links: []
    }
  ],
  pages: []
};

vi.mock('../loaders', () => ({
  loadAllContent: () => mockCollection
}));

import { getRssItems } from '../rss';
import { GET } from '@/app/rss.xml/route';

describe('rss items', () => {
  test('includes public notes and essays only', () => {
    const items = getRssItems();

    expect(items.map((item) => item.link)).toEqual(['/notes/public-note', '/essays/public-essay']);
  });

  test('returns the fields required for rss output', () => {
    expect(getRssItems()[0]).toEqual({
      title: 'Public note',
      link: '/notes/public-note',
      pubDate: '2026-04-08',
      description: 'A public note'
    });
  });

  test('builds rss xml with absolute links from the request origin', async () => {
    const response = await GET(new Request('https://notes.example.test/rss.xml'));
    const xml = await response.text();

    expect(response.headers.get('content-type')).toBe('application/rss+xml; charset=utf-8');
    expect(xml).toContain('<link>https://notes.example.test</link>');
    expect(xml).toContain('<guid>https://notes.example.test/notes/public-note</guid>');
    expect(xml).not.toContain('https://example.com');
  });
});
