import type { Essay, PublicContent, QueryOptions, SeriesGroup, SeriesNavigation } from '@/types/content';

import { loadAllContent } from './loaders';

function byDateDesc(left: { date: string }, right: { date: string }) {
  return right.date.localeCompare(left.date);
}

function byUpdatedDesc(left: { updatedAt: string }, right: { updatedAt: string }) {
  return right.updatedAt.localeCompare(left.updatedAt);
}

function filterDrafts<T extends { draft: boolean }>(items: T[], options?: QueryOptions) {
  if (options?.includeDrafts) {
    return items;
  }

  return items.filter((item) => !item.draft);
}

export function getAllNotes(options?: QueryOptions) {
  return filterDrafts(loadAllContent().notes, options).sort(byDateDesc);
}

export function getAllEssays(options?: QueryOptions) {
  return filterDrafts(loadAllContent().essays, options).sort(byDateDesc);
}

export function getAllProjects(options?: QueryOptions) {
  return filterDrafts(loadAllContent().projects, options).sort(byUpdatedDesc);
}

export function getFeaturedProjects(options?: QueryOptions) {
  return getAllProjects(options).sort(
    (left, right) => Number(right.featured) - Number(left.featured) || byUpdatedDesc(left, right),
  );
}

export function getAllPages(options?: QueryOptions) {
  return filterDrafts(loadAllContent().pages, options).sort((left, right) =>
    left.title.localeCompare(right.title, 'zh-CN'),
  );
}

export function getPageBySlug(slug: string) {
  return getAllPages().find((page) => page.slug === slug);
}

export function getNoteBySlug(slug: string, options?: QueryOptions) {
  return getAllNotes(options).find((note) => note.slug === slug);
}

export function getEssayBySlug(slug: string, options?: QueryOptions) {
  return getAllEssays(options).find((essay) => essay.slug === slug);
}

export function getProjectBySlug(slug: string, options?: QueryOptions) {
  return getAllProjects(options).find((project) => project.slug === slug);
}

export function getAllPublicContent(options?: QueryOptions): PublicContent[] {
  return [...getAllNotes(options), ...getAllEssays(options), ...getAllProjects(options)];
}

export function getAllTags(options?: QueryOptions) {
  const tags = new Set<string>();

  getAllPublicContent(options).forEach((item) => {
    item.tags.forEach((tag) => tags.add(tag));
  });

  return [...tags].sort((left, right) => left.localeCompare(right, 'zh-CN'));
}

export function getTagCounts(options?: QueryOptions) {
  return getAllTags(options).map((tag) => ({
    tag,
    count: getContentByTag(tag, options).length
  }));
}

export function getSeriesGroups(options?: QueryOptions): SeriesGroup[] {
  const groups = getAllEssays(options).reduce<Map<string, Essay[]>>((acc, essay) => {
    if (!essay.series) {
      return acc;
    }

    const items = acc.get(essay.series) ?? [];
    items.push(essay);
    acc.set(essay.series, items);
    return acc;
  }, new Map());

  return [...groups.entries()]
    .map(([slug, items]) => {
      const sortedItems = items.sort(byDateDesc);

      return {
        slug,
        title: slug
          .split('-')
          .map((segment) => segment[0]?.toUpperCase() + segment.slice(1))
          .join(' '),
        summary: sortedItems[0]?.summary ?? '',
        items: sortedItems
      };
    })
    .sort((left, right) => left.slug.localeCompare(right.slug));
}

export function getSeriesBySlug(seriesSlug: string, options?: QueryOptions) {
  return getSeriesGroups(options).find((series) => series.slug === seriesSlug) ?? null;
}

export function getSeriesNavigation(essaySlug: string, options?: QueryOptions): SeriesNavigation | null {
  const current = getEssayBySlug(essaySlug, options);

  if (!current?.series) {
    return null;
  }

  const series = getSeriesBySlug(current.series, options);

  if (!series) {
    return null;
  }

  const index = series.items.findIndex((item) => item.slug === essaySlug);

  return {
    series,
    current,
    previous: index > 0 ? series.items[index - 1] : null,
    next: index >= 0 && index < series.items.length - 1 ? series.items[index + 1] : null
  };
}

export function getContentByTag(tag: string, options?: QueryOptions) {
  return getAllPublicContent(options)
    .filter((item) => item.tags.includes(tag))
    .sort((left, right) => {
      if ('updatedAt' in left && 'updatedAt' in right) {
        return byUpdatedDesc(left, right);
      }

      if ('date' in left && 'date' in right) {
        return byDateDesc(left, right);
      }

      if ('updatedAt' in left) {
        return -1;
      }

      if ('updatedAt' in right) {
        return 1;
      }

      return 0;
    });
}
