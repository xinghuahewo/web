# Personal Site Phase 3 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the site release-ready for ongoing publishing by adding configurable site URL support, RSS/metadata cleanup, and authoring templates/scripts.

**Architecture:** Extend the central site configuration with a canonical site URL and reuse it across metadata and RSS. Add a small local content scaffolding script that generates MDX files for notes, essays, and projects using the current content schema and project directory conventions.

**Tech Stack:** Next.js, TypeScript, existing MDX content system, Node.js scripting, Vitest

---

### Task 1: Add Canonical Site URL Configuration

**Files:**
- Modify: `src/lib/site-config.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/rss.xml/route.ts`

- [ ] **Step 1: Write a failing RSS/domain test**

```ts
import { describe, expect, test } from 'vitest';
import { buildRssXml } from '../rss';

describe('rss xml', () => {
  test('uses configured site url instead of example.com', () => {
    expect(buildRssXml()).not.toContain('https://example.com');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/content/__tests__/rss.test.ts`

Expected: FAIL while example.com is still present.

- [ ] **Step 3: Add configurable site URL**

```ts
export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://web.xinghuahewo.com'
}
```

- [ ] **Step 4: Re-run tests**

Run: `npm test -- src/lib/content/__tests__/rss.test.ts`

Expected: PASS

### Task 2: Add Content Scaffold Script

**Files:**
- Create: `scripts/new-content.mjs`
- Modify: `package.json`
- Create: `scripts/__tests__/new-content.test.ts` or equivalent Vitest-covered helper test if the script is split

- [ ] **Step 1: Write failing scaffold tests**

```ts
test('builds note frontmatter template with slug file path', () => {
  expect(buildTemplate('note', 'weekly-fragment-002')).toContain('title:');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- scripts/__tests__/new-content.test.ts`

Expected: FAIL because helper does not exist.

- [ ] **Step 3: Implement scaffold script**

```bash
npm run new:note -- --slug my-note
npm run new:essay -- --slug my-essay
npm run new:project -- --slug my-project
```

- [ ] **Step 4: Re-run tests**

Run: `npm test -- scripts/__tests__/new-content.test.ts`

Expected: PASS

### Task 3: Update README And Final Verification

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Document environment and authoring workflow**

- [ ] **Step 2: Run full verification**

Run: `npm test`

Expected: PASS

Run: `npm run build`

Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add .
git commit -m "chore: add publishing workflow foundations"
```
