import type { PublicContent } from '@/types/content';

import { getAllPublicContent } from './queries';

function getSeries(item: PublicContent) {
  return 'series' in item ? item.series : undefined;
}

function getProject(item: PublicContent) {
  return 'project' in item ? item.project : undefined;
}

export function getRelatedContent(slug: string, kind: PublicContent['kind']) {
  const pool = getAllPublicContent();
  const current = pool.find((item) => item.slug === slug && item.kind === kind);

  if (!current) {
    return [];
  }

  return pool
    .filter((item) => !(item.slug === current.slug && item.kind === current.kind))
    .map((item) => {
      const sharedTags = item.tags.filter((tag) => current.tags.includes(tag)).length;
      const sameSeries = getSeries(item) && getSeries(item) === getSeries(current) ? 1 : 0;
      const sameProject = getProject(item) && getProject(item) === getProject(current) ? 1 : 0;
      const hasSharedTags = sharedTags > 0 ? 1 : 0;
      const recency =
        'updatedAt' in item
          ? Date.parse(item.updatedAt)
          : 'date' in item
            ? Date.parse(item.date)
            : 0;

      return {
        ...item,
        score: sharedTags,
        sameSeries,
        sameProject,
        hasSharedTags,
        recency
      };
    })
    .sort(
      (left, right) =>
        right.sameSeries - left.sameSeries ||
        right.sameProject - left.sameProject ||
        right.hasSharedTags - left.hasSharedTags ||
        right.score - left.score ||
        right.recency - left.recency,
    )
    .slice(0, 3);
}
