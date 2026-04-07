'use client';

import Link from 'next/link';
import { useDeferredValue, useState } from 'react';

import type { SearchIndexItem } from '@/types/content';

import { TagList } from './tag-list';

type SearchPanelProps = {
  index: SearchIndexItem[];
};

export function SearchPanel({ index }: SearchPanelProps) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const results = !normalizedQuery
    ? []
    : index.filter((item) => {
        const haystack = [item.title, item.summary, item.body, item.tags.join(' ')].join(' ').toLowerCase();
        return haystack.includes(normalizedQuery);
      });

  return (
    <div className="list-stack">
      <header className="list-heading">
        <h1>Search</h1>
        <p>输入关键词以搜索公开内容。</p>
      </header>
      <section className="detail-card search-panel">
        <label className="search-label" htmlFor="site-search-input">
          搜索关键词
        </label>
        <input
          id="site-search-input"
          className="search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="例如：项目分析、实验记录、个人实验室"
        />
      </section>

      {!normalizedQuery ? (
        <section className="status-card">
          <p>输入关键词以搜索公开内容</p>
        </section>
      ) : null}

      {normalizedQuery && results.length === 0 ? (
        <section className="status-card">
          <p>没有找到相关结果。可以换一个标签、主题词或项目名再试一次。</p>
        </section>
      ) : null}

      {results.length > 0 ? (
        <section className="content-grid">
          {results.map((item) => (
            <article className="content-card" key={`${item.kind}-${item.slug}`}>
              <p className="content-meta-line">
                <span>{item.kind.toUpperCase()}</span>
                <span>{item.href}</span>
              </p>
              <h3>
                <Link href={item.href}>{item.title}</Link>
              </h3>
              <p>{item.summary}</p>
              <TagList tags={item.tags} />
            </article>
          ))}
        </section>
      ) : null}
    </div>
  );
}
