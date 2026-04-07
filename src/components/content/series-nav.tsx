import Link from 'next/link';

import type { Essay, SeriesGroup } from '@/types/content';

type SeriesNavProps = {
  series: SeriesGroup;
  current: Essay;
  previous: Essay | null;
  next: Essay | null;
};

export function SeriesNav({ series, current, previous, next }: SeriesNavProps) {
  return (
    <section className="detail-section">
      <div className="status-card series-card">
        <p className="section-eyebrow">Series</p>
        <h2 className="series-title">
          <Link href={`/series/${series.slug}`}>{series.title}</Link>
        </h2>
        <p className="series-summary">当前文章属于该系列，可按顺序继续阅读。</p>
        <ol className="series-list">
          {series.items.map((item) => (
            <li key={item.slug} className={item.slug === current.slug ? 'series-item-current' : undefined}>
              <Link href={`/essays/${item.slug}`}>{item.title}</Link>
            </li>
          ))}
        </ol>
        <div className="series-pagination">
          {previous ? (
            <Link href={`/essays/${previous.slug}`}>上一篇：{previous.title}</Link>
          ) : (
            <span>上一篇：无</span>
          )}
          {next ? <Link href={`/essays/${next.slug}`}>下一篇：{next.title}</Link> : <span>下一篇：无</span>}
        </div>
      </div>
    </section>
  );
}
