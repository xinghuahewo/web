import { notFound } from 'next/navigation';

import { ContentMeta } from '@/components/content/content-meta';
import { MarkdownRenderer } from '@/components/content/markdown-renderer';
import { RelatedContent } from '@/components/content/related-content';
import { SeriesNav } from '@/components/content/series-nav';
import { Container } from '@/components/site/container';
import { getRelatedContent } from '@/lib/content/related';
import { getAllEssays, getEssayBySlug, getSeriesNavigation } from '@/lib/content/queries';
import { renderMdx } from '@/lib/content/render';

type EssayDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllEssays().map((essay) => ({
    slug: essay.slug
  }));
}

export default async function EssayDetailPage({ params }: EssayDetailPageProps) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);

  if (!essay) {
    notFound();
  }

  const content = await renderMdx(essay.body);
  const related = getRelatedContent(essay.slug, essay.kind);
  const seriesNav = getSeriesNavigation(essay.slug);

  return (
    <Container>
      <div className="detail-shell">
        <header className="detail-heading">
          <p className="detail-subtitle">{essay.summary}</p>
          <h1>{essay.title}</h1>
          <ContentMeta item={essay} />
        </header>
        <article className="detail-card">
          <MarkdownRenderer content={content} />
        </article>
        {seriesNav ? (
          <SeriesNav
            current={seriesNav.current}
            next={seriesNav.next}
            previous={seriesNav.previous}
            series={seriesNav.series}
          />
        ) : null}
        <RelatedContent items={related} />
      </div>
    </Container>
  );
}
