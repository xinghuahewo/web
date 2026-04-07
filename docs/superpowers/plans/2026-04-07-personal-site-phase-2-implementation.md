# Personal Site Phase 2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add content discovery and revisit features to the personal site: local search, essay series pages, RSS output, and upgraded related-content behavior.

**Architecture:** Extend the existing file-driven content layer with build-time search indexing, series aggregation, and RSS generation. Keep all new behavior static-first: compute series and search data from public content at build time, expose `/search`, `/series/[slug]`, and `/rss.xml`, and upgrade detail-page recommendation logic without introducing external services.

**Tech Stack:** Next.js App Router, React, TypeScript, existing MDX content system, Vitest, Testing Library

---

### Task 1: Extend Content Queries For Series, Search, And RSS

**Files:**
- Modify: `src/types/content.ts`
- Modify: `src/lib/content/queries.ts`
- Modify: `src/lib/content/related.ts`
- Create: `src/lib/content/search.ts`
- Create: `src/lib/content/rss.ts`
- Create: `src/lib/content/__tests__/search.test.ts`
- Modify: `src/lib/content/__tests__/queries.test.ts`
- Modify: `src/lib/content/__tests__/related.test.ts`

- [ ] **Step 1: Write the failing search and series tests**

```ts
// src/lib/content/__tests__/search.test.ts
import { describe, expect, test } from 'vitest';
import { buildSearchIndex, searchContent } from '../search';

describe('search content', () => {
  test('excludes draft content from the search index', () => {
    const index = buildSearchIndex();
    expect(index.some((item) => item.slug === 'weekly-fragment-hidden')).toBe(false);
  });

  test('matches title, summary, and tags', () => {
    const results = searchContent('项目分析');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.slug).toBe('personal-site-lab');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/content/__tests__/search.test.ts`

Expected: FAIL because the search helpers do not exist yet.

- [ ] **Step 3: Extend content queries for series and RSS**

```ts
// src/lib/content/queries.ts
export function getSeriesGroups() {
  return getAllEssays().reduce<Record<string, Essay[]>>((groups, essay) => {
    if (!essay.series) return groups;
    if (!groups[essay.series]) groups[essay.series] = [];
    groups[essay.series].push(essay);
    return groups;
  }, {});
}
```

```ts
// src/lib/content/rss.ts
export function getRssItems() {
  return [...getAllNotes(), ...getAllEssays()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((item) => ({
      title: item.title,
      link: item.kind === 'note' ? `/notes/${item.slug}` : `/essays/${item.slug}`,
      pubDate: item.date,
      description: item.summary
    }));
}
```

- [ ] **Step 4: Implement search index and upgraded related ranking**

```ts
// src/lib/content/search.ts
export function buildSearchIndex() {
  return getAllPublicContent().map((item) => ({
    slug: item.slug,
    kind: item.kind,
    title: item.title,
    summary: item.summary,
    tags: item.tags,
    body: item.body
  }));
}
```

```ts
// src/lib/content/related.ts
const sameSeries = getSeries(item) && getSeries(item) === getSeries(current) ? 10 : 0;
const sameProject = getProject(item) && getProject(item) === getProject(current) ? 6 : 0;
const sharedTags = item.tags.filter((tag) => current.tags.includes(tag)).length;
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm test -- src/lib/content/__tests__/search.test.ts src/lib/content/__tests__/queries.test.ts src/lib/content/__tests__/related.test.ts`

Expected: PASS with all related content-library tests green.

- [ ] **Step 6: Commit**

```bash
git add src/types/content.ts src/lib/content
git commit -m "feat: add discovery queries for phase two"
```

### Task 2: Add Search Page And Discovery UI

**Files:**
- Create: `src/app/search/page.tsx`
- Create: `src/components/content/search-panel.tsx`
- Modify: `src/components/site/site-nav.tsx`
- Modify: `src/app/page.tsx`
- Create: `src/app/__tests__/search-smoke.test.tsx`

- [ ] **Step 1: Write the failing search page smoke test**

```tsx
// src/app/__tests__/search-smoke.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import SearchPage from '../search/page';

test('search page renders title and empty-state guidance', async () => {
  render(await SearchPage());
  expect(screen.getByText('Search')).toBeInTheDocument();
  expect(screen.getByText('输入关键词以搜索公开内容')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/app/__tests__/search-smoke.test.tsx`

Expected: FAIL because the search route does not exist yet.

- [ ] **Step 3: Implement the search page and client search panel**

```tsx
// src/components/content/search-panel.tsx
'use client';

import { useDeferredValue, useState } from 'react';
```

```tsx
// src/app/search/page.tsx
export default function SearchPage() {
  const index = buildSearchIndex();
  return <SearchPanel index={index} />;
}
```

- [ ] **Step 4: Add navigation and lightweight homepage entry**

```tsx
// src/components/site/site-nav.tsx
{ href: '/search', label: 'Search' }
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- src/app/__tests__/search-smoke.test.tsx src/app/__tests__/routes-smoke.test.tsx`

Expected: PASS with the search smoke test and existing route smoke tests green.

- [ ] **Step 6: Commit**

```bash
git add src/app/search src/components/content/search-panel.tsx src/components/site/site-nav.tsx src/app/page.tsx src/app/__tests__/search-smoke.test.tsx
git commit -m "feat: add local search page"
```

### Task 3: Add Series Pages And Essay Detail Navigation

**Files:**
- Create: `src/app/series/[slug]/page.tsx`
- Create: `src/components/content/series-nav.tsx`
- Modify: `src/app/essays/[slug]/page.tsx`
- Create: `src/lib/content/__tests__/series.test.ts`

- [ ] **Step 1: Write the failing series test**

```ts
// src/lib/content/__tests__/series.test.ts
import { describe, expect, test } from 'vitest';
import { getSeriesBySlug, getSeriesNavigation } from '../queries';

describe('series queries', () => {
  test('returns ordered series entries and navigation for the current essay', () => {
    const series = getSeriesBySlug('building-in-public');
    expect(series?.items.length).toBeGreaterThan(0);

    const nav = getSeriesNavigation('building-a-personal-lab');
    expect(nav?.series.slug).toBe('building-in-public');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/content/__tests__/series.test.ts`

Expected: FAIL because series helpers do not exist yet.

- [ ] **Step 3: Implement series query helpers and page route**

```ts
// src/lib/content/queries.ts
export function getSeriesBySlug(seriesSlug: string) {
  const items = getAllEssays().filter((essay) => essay.series === seriesSlug);
  return items.length ? { slug: seriesSlug, items } : null;
}
```

```tsx
// src/app/series/[slug]/page.tsx
export default async function SeriesDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);
  if (!series) notFound();
  return <div>{series.slug}</div>;
}
```

- [ ] **Step 4: Add series navigation to essay detail pages**

```tsx
// src/app/essays/[slug]/page.tsx
<SeriesNav series={seriesNav.series} previous={seriesNav.previous} next={seriesNav.next} />
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- src/lib/content/__tests__/series.test.ts src/app/__tests__/routes-smoke.test.tsx`

Expected: PASS with series and route tests green.

- [ ] **Step 6: Commit**

```bash
git add src/app/series src/components/content/series-nav.tsx src/app/essays/[slug]/page.tsx src/lib/content/__tests__/series.test.ts src/lib/content/queries.ts
git commit -m "feat: add essay series navigation"
```

### Task 4: Add RSS Route And Final Verification

**Files:**
- Create: `src/app/rss.xml/route.ts`
- Modify: `README.md`
- Modify: `src/app/about/page.tsx`
- Modify: `src/app/notes/[slug]/page.tsx`
- Modify: `src/app/projects/[slug]/page.tsx`

- [ ] **Step 1: Write the failing RSS test**

```ts
// src/lib/content/__tests__/rss.test.ts
import { describe, expect, test } from 'vitest';
import { getRssItems } from '../rss';

describe('rss items', () => {
  test('includes public notes and essays only', () => {
    const items = getRssItems();
    expect(items.some((item) => item.link.includes('/projects/'))).toBe(false);
    expect(items.length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/content/__tests__/rss.test.ts`

Expected: FAIL because the RSS helpers or route do not exist yet.

- [ ] **Step 3: Implement the RSS route and lightweight site hooks**

```ts
// src/app/rss.xml/route.ts
export async function GET() {
  const items = getRssItems();
  return new Response(buildRssXml(items), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
  });
}
```

- [ ] **Step 4: Run full verification**

Run: `npm test`

Expected: PASS with all tests green.

Run: `npm run build`

Expected: PASS with successful production build including `/search`, `/series/[slug]`, and `/rss.xml`.

- [ ] **Step 5: Update docs**

```md
## 第二阶段能力

- 本地搜索
- 系列页
- RSS 订阅
- 升级后的关联内容
```

- [ ] **Step 6: Commit**

```bash
git add src/app/rss.xml src/lib/content/__tests__/rss.test.ts src/lib/content/rss.ts README.md src/app/about/page.tsx src/app/notes/[slug]/page.tsx src/app/projects/[slug]/page.tsx
git commit -m "feat: add phase two discovery features"
```
