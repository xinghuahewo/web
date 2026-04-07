import { notFound } from 'next/navigation';

import { ContentMeta } from '@/components/content/content-meta';
import { MarkdownRenderer } from '@/components/content/markdown-renderer';
import { RelatedContent } from '@/components/content/related-content';
import { Container } from '@/components/site/container';
import { getRelatedContent } from '@/lib/content/related';
import { getAllProjects, getProjectBySlug } from '@/lib/content/queries';
import { renderMdx } from '@/lib/content/render';

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug
  }));
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const content = await renderMdx(project.body);
  const related = getRelatedContent(project.slug, project.kind);

  return (
    <Container>
      <div className="detail-shell">
        <header className="detail-heading">
          <p className="detail-subtitle">{project.summary}</p>
          <h1>{project.title}</h1>
          <ContentMeta item={project} />
        </header>
        <article className="detail-card">
          <MarkdownRenderer content={content} />
        </article>
        <RelatedContent items={related} />
      </div>
    </Container>
  );
}
