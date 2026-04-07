import path from 'node:path';

export type ContentScaffoldKind = 'note' | 'essay' | 'project';

export function slugifyTitle(title: string) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getTargetFilePath(kind: ContentScaffoldKind, slug: string) {
  return path.join(process.cwd(), 'content', `${kind}s`, `${slug}.mdx`);
}

export function buildTemplate(kind: ContentScaffoldKind, slug: string, title: string) {
  const today = new Date().toISOString().slice(0, 10);

  if (kind === 'project') {
    return `---
title: "${title}"
summary: "用一句话描述这个项目。"
tags:
  - 项目分析
status: "active"
startedAt: "${today}"
updatedAt: "${today}"
featured: false
draft: false
links: []
---

写下这个项目是什么、为什么做，以及它目前推进到哪里。`;
  }

  const extra = kind === 'essay' ? 'series: ""\n' : '';

  return `---
title: "${title}"
date: "${today}"
summary: "用一句话概括这篇内容。"
tags:
  - 实验记录
draft: false
${extra}---

从这里开始写。`;
}
