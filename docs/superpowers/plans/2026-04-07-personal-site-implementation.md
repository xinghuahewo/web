# Personal Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a simplified-Chinese personal digital-garden site with Next.js, MDX content, list/detail pages for notes, essays, and projects, plus tags and a lightweight about page.

**Architecture:** Use the Next.js App Router as the page shell, a file-driven MDX content layer under `content/`, and a small typed content library under `src/lib/content`. Keep the first version fully static with build-time content aggregation, explicit draft filtering, simple related-content rules, and a calm reading-first UI.

**Tech Stack:** Next.js, React, TypeScript, MDX, gray-matter, zod, Vitest, Testing Library, npm

---

### Task 1: Initialize Repository And App Skeleton

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `next-env.d.ts`
- Create: `postcss.config.js`
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`
- Create: `src/components/site/site-header.tsx`
- Create: `src/components/site/site-footer.tsx`
- Create: `src/components/site/container.tsx`
- Create: `src/components/site/site-nav.tsx`

- [ ] **Step 1: Write the failing smoke test**

```tsx
// src/app/__tests__/layout-smoke.test.tsx
import { render, screen } from '@testing-library/react';
import RootLayout from '../layout';

test('renders global shell with site title in simplified Chinese', () => {
  render(
    <RootLayout>
      <div>body</div>
    </RootLayout>,
  );

  expect(screen.getByText('个人实验室')).toBeInTheDocument();
  expect(screen.getByText('Notes')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/app/__tests__/layout-smoke.test.tsx`

Expected: FAIL because Next.js app files and test tooling do not exist yet.

- [ ] **Step 3: Initialize the project files**

```json
// package.json
{
  "name": "web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@mdx-js/react": "^3.0.1",
    "gray-matter": "^4.0.3",
    "next": "^15.2.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.2.0",
    "@types/node": "^22.13.10",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "jsdom": "^26.0.0",
    "typescript": "^5.8.2",
    "vitest": "^3.0.9"
  }
}
```

```gitignore
# .gitignore
node_modules
.next
coverage
.vercel
.worktrees
.superpowers
dist
```

```tsx
// src/app/layout.tsx
import './globals.css';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

export const metadata = {
  title: '个人实验室',
  description: '记录项目分析、实验过程与长期思考。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Add the minimal shell components and styles**

```tsx
// src/components/site/site-header.tsx
import { Container } from './container';
import { SiteNav } from './site-nav';

export function SiteHeader() {
  return (
    <header>
      <Container>
        <a href="/">个人实验室</a>
        <SiteNav />
      </Container>
    </header>
  );
}
```

```tsx
// src/components/site/site-nav.tsx
const ITEMS = [
  ['/', 'Home'],
  ['/notes', 'Notes'],
  ['/essays', 'Essays'],
  ['/projects', 'Projects'],
  ['/about', 'About'],
] as const;

export function SiteNav() {
  return (
    <nav aria-label="Primary">
      <ul>
        {ITEMS.map(([href, label]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- src/app/__tests__/layout-smoke.test.tsx`

Expected: PASS with one passing test.

- [ ] **Step 6: Commit**

```bash
git add .gitignore package.json tsconfig.json next.config.ts next-env.d.ts postcss.config.js src/app src/components/site
git commit -m "feat: initialize next app shell"
```

### Task 2: Build Typed Content Loading With Draft Filtering

**Files:**
- Create: `src/types/content.ts`
- Create: `src/lib/content/schema.ts`
- Create: `src/lib/content/paths.ts`
- Create: `src/lib/content/loaders.ts`
- Create: `src/lib/content/queries.ts`
- Create: `src/lib/content/__tests__/queries.test.ts`
- Create: `content/notes/weekly-fragment-001.mdx`
- Create: `content/essays/building-a-personal-lab.mdx`
- Create: `content/projects/personal-site-lab.mdx`
- Create: `content/pages/about.mdx`

- [ ] **Step 1: Write failing content query tests**

```ts
// src/lib/content/__tests__/queries.test.ts
import { describe, expect, test } from 'vitest';
import { getAllNotes, getAllTags, getFeaturedProjects } from '../queries';

describe('content queries', () => {
  test('filters draft notes from public results', () => {
    const notes = getAllNotes();
    expect(notes.every((note) => note.draft === false)).toBe(true);
  });

  test('returns normalized tags across content types', () => {
    expect(getAllTags()).toContain('项目分析');
  });

  test('returns featured projects first', () => {
    const projects = getFeaturedProjects();
    expect(projects[0]?.featured).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/content/__tests__/queries.test.ts`

Expected: FAIL because the content library and sample MDX content do not exist.

- [ ] **Step 3: Create typed schemas and content loaders**

```ts
// src/types/content.ts
export type ContentKind = 'note' | 'essay' | 'project' | 'page';

export type BaseContent = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  draft: boolean;
  body: string;
};

export type Note = BaseContent & {
  kind: 'note';
  date: string;
};

export type Essay = BaseContent & {
  kind: 'essay';
  date: string;
  series?: string;
  cover?: string;
};

export type Project = BaseContent & {
  kind: 'project';
  status: 'active' | 'paused' | 'archived';
  startedAt: string;
  updatedAt: string;
  featured: boolean;
  links: Array<{ label: string; href: string }>;
};
```

```ts
// src/lib/content/schema.ts
import { z } from 'zod';

export const noteSchema = z.object({
  title: z.string(),
  date: z.string(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});
```

- [ ] **Step 4: Add sample MDX content covering all content types**

```mdx
---
title: "这个站的第一个碎片"
date: "2026-04-07"
summary: "记录搭建个人实验室时的一些起点判断。"
tags:
  - 项目分析
  - 实验记录
draft: false
---

先把容器搭起来，再慢慢往里面放内容。
```

```mdx
---
title: "个人实验室为什么比个人主页更适合长期写作"
date: "2026-04-07"
summary: "从更新节奏、表达压力和内容组织三个角度解释数字花园式个人站的价值。"
tags:
  - 方法
  - 项目分析
draft: false
series: "building-in-public"
---

一个稳定的网站，首先应该是一个稳定的写作容器。
```

- [ ] **Step 5: Implement query helpers and public filtering**

```ts
// src/lib/content/queries.ts
import { cache } from 'react';
import { loadAllContent } from './loaders';

const isPublic = <T extends { draft: boolean }>(item: T) => item.draft === false;

export const getAllNotes = cache(() =>
  loadAllContent().notes.filter(isPublic).sort((a, b) => b.date.localeCompare(a.date)),
);

export const getFeaturedProjects = cache(() =>
  loadAllContent().projects
    .filter(isPublic)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.updatedAt.localeCompare(a.updatedAt)),
);
```

- [ ] **Step 6: Run test to verify it passes**

Run: `npm test -- src/lib/content/__tests__/queries.test.ts`

Expected: PASS with three passing tests.

- [ ] **Step 7: Commit**

```bash
git add content src/types/content.ts src/lib/content
git commit -m "feat: add typed mdx content system"
```

### Task 3: Render MDX And Shared Content UI

**Files:**
- Create: `src/components/content/tag-list.tsx`
- Create: `src/components/content/content-card.tsx`
- Create: `src/components/content/project-card.tsx`
- Create: `src/components/content/section-title.tsx`
- Create: `src/components/content/markdown-renderer.tsx`
- Create: `src/components/content/related-content.tsx`
- Create: `src/components/content/content-meta.tsx`
- Create: `src/lib/content/related.ts`
- Create: `src/lib/content/__tests__/related.test.ts`

- [ ] **Step 1: Write the failing related-content test**

```ts
// src/lib/content/__tests__/related.test.ts
import { describe, expect, test } from 'vitest';
import { getRelatedContent } from '../related';

describe('getRelatedContent', () => {
  test('prefers items sharing tags with the source content', () => {
    const related = getRelatedContent('building-a-personal-lab', 'essay');
    expect(related[0]?.tags).toContain('项目分析');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/content/__tests__/related.test.ts`

Expected: FAIL because related-content logic does not exist.

- [ ] **Step 3: Implement the shared content presentation layer**

```tsx
// src/components/content/tag-list.tsx
type TagListProps = {
  tags: string[];
};

export function TagList({ tags }: TagListProps) {
  return (
    <ul>
      {tags.map((tag) => (
        <li key={tag}>
          <a href={`/tags/${encodeURIComponent(tag)}`}>{tag}</a>
        </li>
      ))}
    </ul>
  );
}
```

```tsx
// src/components/content/markdown-renderer.tsx
import { MDXProvider } from '@mdx-js/react';

type MarkdownRendererProps = {
  code: React.ReactNode;
};

export function MarkdownRenderer({ code }: MarkdownRendererProps) {
  return <MDXProvider>{code}</MDXProvider>;
}
```

- [ ] **Step 4: Implement related-content rules**

```ts
// src/lib/content/related.ts
import { getAllEssays, getAllNotes, getAllProjects } from './queries';

export function getRelatedContent(slug: string, kind: 'note' | 'essay' | 'project') {
  const pool = [...getAllNotes(), ...getAllEssays(), ...getAllProjects()];
  const current = pool.find((item) => item.slug === slug && item.kind === kind);

  if (!current) {
    return [];
  }

  return pool
    .filter((item) => !(item.slug === current.slug && item.kind === current.kind))
    .map((item) => ({
      ...item,
      score: item.tags.filter((tag) => current.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- src/lib/content/__tests__/related.test.ts`

Expected: PASS with one passing test.

- [ ] **Step 6: Commit**

```bash
git add src/components/content src/lib/content/related.ts src/lib/content/__tests__/related.test.ts
git commit -m "feat: add shared content presentation"
```

### Task 4: Implement Notes, Essays, Projects, And About Routes

**Files:**
- Create: `src/app/page.tsx`
- Create: `src/app/notes/page.tsx`
- Create: `src/app/notes/[slug]/page.tsx`
- Create: `src/app/essays/page.tsx`
- Create: `src/app/essays/[slug]/page.tsx`
- Create: `src/app/projects/page.tsx`
- Create: `src/app/projects/[slug]/page.tsx`
- Create: `src/app/about/page.tsx`
- Create: `src/app/tags/page.tsx`
- Create: `src/app/tags/[tag]/page.tsx`
- Create: `src/app/__tests__/routes-smoke.test.tsx`

- [ ] **Step 1: Write failing route smoke tests**

```tsx
// src/app/__tests__/routes-smoke.test.tsx
import { render, screen } from '@testing-library/react';
import HomePage from '../page';
import NotesPage from '../notes/page';

test('home page shows recent notes and essays sections', async () => {
  render(await HomePage());
  expect(screen.getByText('最近笔记')).toBeInTheDocument();
  expect(screen.getByText('最近文章')).toBeInTheDocument();
});

test('notes page renders note entries', async () => {
  render(await NotesPage());
  expect(screen.getByText('这个站的第一个碎片')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/app/__tests__/routes-smoke.test.tsx`

Expected: FAIL because the route files do not exist.

- [ ] **Step 3: Implement list pages and homepage**

```tsx
// src/app/page.tsx
import { ContentCard } from '@/components/content/content-card';
import { ProjectCard } from '@/components/content/project-card';
import { SectionTitle } from '@/components/content/section-title';
import { getAllEssays, getAllNotes, getFeaturedProjects } from '@/lib/content/queries';

export default function HomePage() {
  const notes = getAllNotes().slice(0, 4);
  const essays = getAllEssays().slice(0, 4);
  const projects = getFeaturedProjects().slice(0, 3);

  return (
    <div>
      <section>
        <p>这里记录项目分析、实验过程和一些暂时还没想清楚的东西。</p>
      </section>
      <section>
        <SectionTitle title="最近笔记" href="/notes" />
        {notes.map((note) => (
          <ContentCard key={note.slug} item={note} />
        ))}
      </section>
      <section>
        <SectionTitle title="最近文章" href="/essays" />
        {essays.map((essay) => (
          <ContentCard key={essay.slug} item={essay} />
        ))}
      </section>
      <section>
        <SectionTitle title="项目入口" href="/projects" />
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </div>
  );
}
```

- [ ] **Step 4: Implement dynamic detail pages and tags**

```tsx
// src/app/notes/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getNoteBySlug } from '@/lib/content/queries';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function NoteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return <article><h1>{note.title}</h1></article>;
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- src/app/__tests__/routes-smoke.test.tsx`

Expected: PASS with two passing tests.

- [ ] **Step 6: Commit**

```bash
git add src/app
git commit -m "feat: add site routes and pages"
```

### Task 5: Add Verification, Build Safety, And Repository Wiring

**Files:**
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `README.md`
- Modify: `package.json`

- [ ] **Step 1: Write the failing integration verification test**

```ts
// src/lib/content/__tests__/integration.test.ts
import { describe, expect, test } from 'vitest';
import { getAllEssays, getAllNotes, getAllProjects } from '../queries';

describe('content integration', () => {
  test('loads all first-version content collections', () => {
    expect(getAllNotes().length).toBeGreaterThan(0);
    expect(getAllEssays().length).toBeGreaterThan(0);
    expect(getAllProjects().length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/content/__tests__/integration.test.ts`

Expected: FAIL until the test runner configuration is finalized and wired correctly.

- [ ] **Step 3: Finalize test and build configuration**

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

```ts
// vitest.setup.ts
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 4: Run all verification commands**

Run: `npm test`

Expected: PASS with all tests green.

Run: `npm run build`

Expected: PASS with a successful Next.js production build.

- [ ] **Step 5: Add usage documentation**

```md
# web

一个以简体中文为主的个人数字花园，使用 Next.js 与 MDX 构建。

## 开发

```bash
npm install
npm run dev
```

## 测试

```bash
npm test
```
```

- [ ] **Step 6: Commit**

```bash
git add package.json vitest.config.ts vitest.setup.ts README.md src/lib/content/__tests__/integration.test.ts
git commit -m "chore: add verification and project docs"
```
