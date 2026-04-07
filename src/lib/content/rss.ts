import type { RssItem } from '@/types/content';

import { siteConfig } from '@/lib/site-config';

import { getAllEssays, getAllNotes } from './queries';

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function getRssItems(): RssItem[] {
  return [...getAllNotes(), ...getAllEssays()]
    .sort((left, right) => right.date.localeCompare(left.date))
    .map((item) => ({
      title: item.title,
      link: item.kind === 'note' ? `/notes/${item.slug}` : `/essays/${item.slug}`,
      pubDate: item.date,
      description: item.summary
    }));
}

export function buildRssXml(baseUrl = siteConfig.siteUrl) {
  const items = getRssItems()
    .map(
      (item) => `<item>
  <title>${escapeXml(item.title)}</title>
  <link>${escapeXml(`${baseUrl}${item.link}`)}</link>
  <guid>${escapeXml(`${baseUrl}${item.link}`)}</guid>
  <pubDate>${new Date(item.pubDate).toUTCString()}</pubDate>
  <description>${escapeXml(item.description)}</description>
</item>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${escapeXml(siteConfig.title)}</title>
  <link>${escapeXml(baseUrl)}</link>
  <description>${escapeXml(siteConfig.description)}</description>
  ${items}
</channel>
</rss>`;
}
