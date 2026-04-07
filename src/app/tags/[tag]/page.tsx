import { ContentCard } from '@/components/content/content-card';
import { ProjectCard } from '@/components/content/project-card';
import { Container } from '@/components/site/container';
import { getAllTags, getContentByTag } from '@/lib/content/queries';

type TagPageProps = {
  params: Promise<{ tag: string }>;
};

export function generateStaticParams() {
  return getAllTags().map((tag) => ({
    tag: encodeURIComponent(tag)
  }));
}

export default async function TagDetailPage({ params }: TagPageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const items = getContentByTag(decodedTag);

  return (
    <Container>
      <div className="list-stack">
        <header className="list-heading">
          <h1>{decodedTag}</h1>
          <p>这个主题下的所有公开内容。</p>
        </header>
        <div className="content-grid">
          {items.map((item) =>
            item.kind === 'project' ? (
              <ProjectCard key={`${item.kind}-${item.slug}`} project={item} />
            ) : (
              <ContentCard key={`${item.kind}-${item.slug}`} item={item} />
            ),
          )}
        </div>
      </div>
    </Container>
  );
}
