import { describe, expect, test } from 'vitest';

import {
  getAllEssays,
  getAllNotes,
  getAllPages,
  getAllPublicContent,
  getAllTags,
  getEssayBySlug,
  getFeaturedProjects,
  getNoteBySlug,
  getPageBySlug,
  getProjectBySlug,
  getSeriesBySlug,
  getSeriesGroups,
  getSeriesNavigation
} from '../queries';

describe('content queries', () => {
  test('filters draft notes from public results', () => {
    const notes = getAllNotes();

    expect(notes).toHaveLength(1);
    expect(notes[0]?.slug).toBe('weekly-fragment-001');
    expect(notes.every((note) => note.draft === false)).toBe(true);
  });

  test('returns public essays sorted by date descending', () => {
    const essays = getAllEssays();

    expect(essays).toHaveLength(1);
    expect(essays[0]?.slug).toBe('building-a-personal-lab');
    expect(essays.every((essay) => essay.draft === false)).toBe(true);
  });

  test('returns featured projects first', () => {
    const projects = getFeaturedProjects();

    expect(projects[0]?.featured).toBe(true);
    expect(projects[0]?.slug).toBe('personal-site-lab');
  });

  test('aggregates normalized tags across public content types', () => {
    expect(getAllTags()).toEqual(expect.arrayContaining(['项目分析', '实验记录', '方法']));
  });

  test('loads about page content', () => {
    const about = getPageBySlug('about');

    expect(about?.slug).toBe('about');
    expect(getAllPages()).toHaveLength(1);
  });

  test('loads content by slug within each collection', () => {
    expect(getNoteBySlug('weekly-fragment-001')?.slug).toBe('weekly-fragment-001');
    expect(getEssayBySlug('building-a-personal-lab')?.slug).toBe('building-a-personal-lab');
    expect(getProjectBySlug('personal-site-lab')?.slug).toBe('personal-site-lab');
  });

  test('returns public content across notes essays and projects only', () => {
    const content = getAllPublicContent();

    expect(content).toHaveLength(3);
    expect(content.every((item) => item.kind !== 'page')).toBe(true);
    expect(content.every((item) => item.draft === false)).toBe(true);
  });

  test('aggregates essays into series groups', () => {
    const groups = getSeriesGroups();

    expect(groups).toHaveLength(1);
    expect(groups[0]?.slug).toBe('building-in-public');
    expect(groups[0]?.title).toBe('Building In Public');
    expect(groups[0]?.summary).toBe(getEssayBySlug('building-a-personal-lab')?.summary);
    expect(groups[0]?.items.map((item) => item.slug)).toEqual(['building-a-personal-lab']);
  });

  test('returns series detail and essay navigation', () => {
    const series = getSeriesBySlug('building-in-public');
    const navigation = getSeriesNavigation('building-a-personal-lab');

    expect(series?.slug).toBe('building-in-public');
    expect(series?.items).toHaveLength(1);
    expect(navigation?.series.slug).toBe('building-in-public');
    expect(navigation?.current.slug).toBe('building-a-personal-lab');
    expect(navigation?.previous).toBeNull();
    expect(navigation?.next).toBeNull();
  });
});
