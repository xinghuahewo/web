import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

function slugifyTitle(title) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getTargetFilePath(kind, slug) {
  return path.join(process.cwd(), 'content', `${kind}s`, `${slug}.mdx`);
}

function buildTemplate(kind, title) {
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

const kind = process.argv[2];
const args = process.argv.slice(3);

function getArg(flag) {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
}

if (!kind || !['note', 'essay', 'project'].includes(kind)) {
  console.error('Usage: node scripts/new-content.mjs <note|essay|project> --slug my-slug --title "标题"');
  process.exit(1);
}

const title = getArg('--title') ?? '未命名内容';
const slug = getArg('--slug') ?? slugifyTitle(title);
const target = getTargetFilePath(kind, slug);

fs.mkdirSync(path.dirname(target), { recursive: true });

if (fs.existsSync(target)) {
  console.error(`File already exists: ${target}`);
  process.exit(1);
}

fs.writeFileSync(target, buildTemplate(kind, title), 'utf8');
console.log(target);
