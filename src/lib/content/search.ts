import type { SearchIndexItem } from '@/types/content';

import { getAllPublicContent } from './queries';

function normalize(text: string) {
  return text.toLowerCase().trim();
}

function getHref(kind: SearchIndexItem['kind'], slug: string) {
  switch (kind) {
    case 'note':
      return `/notes/${slug}`;
    case 'essay':
      return `/essays/${slug}`;
    case 'project':
      return `/projects/${slug}`;
  }
}

export function buildSearchIndex(): SearchIndexItem[] {
  return getAllPublicContent().map((item) => ({
    slug: item.slug,
    kind: item.kind,
    title: item.title,
    summary: item.summary,
    tags: item.tags,
    body: item.body,
    href: getHref(item.kind, item.slug)
  }));
}

export function searchContent(query: string) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return [];
  }

  return buildSearchIndex()
    .map((item) => {
      const titleScore = normalize(item.title).includes(normalizedQuery) ? 4 : 0;
      const summaryScore = normalize(item.summary).includes(normalizedQuery) ? 3 : 0;
      const tagScore = item.tags.some((tag) => normalize(tag).includes(normalizedQuery)) ? 5 : 0;
      const bodyScore = normalize(item.body).includes(normalizedQuery) ? 1 : 0;

      return {
        ...item,
        score: titleScore + summaryScore + tagScore + bodyScore
      };
    })
    .filter((item) => item.score > 0)
    .sort((left, right) => right.score - left.score || left.kind.localeCompare(right.kind));
}
