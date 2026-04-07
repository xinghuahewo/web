import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { SeriesNav } from '@/components/content/series-nav';
import { getSeriesBySlug, getSeriesNavigation } from '../queries';

describe('series queries', () => {
  test('returns ordered series entries and navigation for the current essay', () => {
    const series = getSeriesBySlug('building-in-public');

    expect(series).not.toBeNull();
    expect(series?.items.length).toBeGreaterThan(0);

    const nav = getSeriesNavigation('building-a-personal-lab');
    expect(nav?.series.slug).toBe('building-in-public');
    expect(nav?.current.slug).toBe('building-a-personal-lab');
  });

  test('renders a clear entry point to the series detail page', () => {
    const series = getSeriesBySlug('building-in-public');
    const nav = getSeriesNavigation('building-a-personal-lab');

    expect(series).not.toBeNull();
    expect(nav).not.toBeNull();

    render(
      <SeriesNav
        current={nav!.current}
        next={nav!.next}
        previous={nav!.previous}
        series={series!}
      />,
    );

    expect(screen.getByRole('link', { name: 'Building In Public' })).toHaveAttribute(
      'href',
      '/series/building-in-public',
    );
  });
});
