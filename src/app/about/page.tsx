import { notFound } from 'next/navigation';

import { MarkdownRenderer } from '@/components/content/markdown-renderer';
import { Container } from '@/components/site/container';
import { getPageBySlug } from '@/lib/content/queries';
import { renderMdx } from '@/lib/content/render';

export default async function AboutPage() {
  const page = getPageBySlug('about');

  if (!page) {
    notFound();
  }

  const content = await renderMdx(page.body);

  return (
    <Container>
      <div className="detail-shell">
        <header className="detail-heading">
          <p className="detail-subtitle">{page.summary}</p>
          <h1>{page.title}</h1>
        </header>
        <section className="detail-card">
          <MarkdownRenderer content={content} />
        </section>
      </div>
    </Container>
  );
}
