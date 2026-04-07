import Link from 'next/link';

import { Container } from '@/components/site/container';
import { getTagCounts } from '@/lib/content/queries';

export default function TagsPage() {
  const tagCounts = getTagCounts();

  return (
    <Container>
      <div className="list-stack">
        <header className="list-heading">
          <h1>Tags</h1>
          <p>用少量稳定的长期主题，把碎片、文章和项目重新串联起来。</p>
        </header>
        <section className="tag-cloud">
          <ul className="tag-cloud-list">
            {tagCounts.map(({ tag, count }) => (
              <li key={tag}>
                <Link className="tag-count-link" href={`/tags/${encodeURIComponent(tag)}`}>
                  <span>{tag}</span>
                  <span className="tag-count">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
  );
}
