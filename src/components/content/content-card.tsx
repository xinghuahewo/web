import Link from 'next/link';

import type { Essay, Note } from '@/types/content';

import { ContentMeta } from './content-meta';

type ContentCardProps = {
  item: Note | Essay;
};

export function ContentCard({ item }: ContentCardProps) {
  const href = item.kind === 'note' ? `/notes/${item.slug}` : `/essays/${item.slug}`;

  return (
    <article className="content-card">
      <ContentMeta item={item} />
      <h3>
        <Link href={href}>{item.title}</Link>
      </h3>
      <p>{item.summary}</p>
    </article>
  );
}
