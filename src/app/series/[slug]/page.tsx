import { notFound } from 'next/navigation';

import { ContentCard } from '@/components/content/content-card';
import { SectionTitle } from '@/components/content/section-title';
import { Container } from '@/components/site/container';
import { getSeriesBySlug, getSeriesGroups } from '@/lib/content/queries';

type SeriesDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getSeriesGroups().map((series) => ({
    slug: series.slug
  }));
}

export default async function SeriesDetailPage({ params }: SeriesDetailPageProps) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);

  if (!series) {
    notFound();
  }

  return (
    <Container>
      <div className="list-stack">
        <header className="list-heading">
          <h1>{series.title}</h1>
          <p>这个系列下的所有长文章，按时间顺序组织。</p>
        </header>
        <section>
          <SectionTitle title="系列文章" eyebrow="Series Essays" />
          <div className="content-grid">
            {series.items.map((essay) => (
              <ContentCard key={essay.slug} item={essay} />
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
