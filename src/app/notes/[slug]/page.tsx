import { notFound } from 'next/navigation';

import { ContentMeta } from '@/components/content/content-meta';
import { MarkdownRenderer } from '@/components/content/markdown-renderer';
import { RelatedContent } from '@/components/content/related-content';
import { Container } from '@/components/site/container';
import { getRelatedContent } from '@/lib/content/related';
import { getAllNotes, getNoteBySlug } from '@/lib/content/queries';
import { renderMdx } from '@/lib/content/render';

type NoteDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllNotes().map((note) => ({
    slug: note.slug
  }));
}

export default async function NoteDetailPage({ params }: NoteDetailPageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const content = await renderMdx(note.body);
  const related = getRelatedContent(note.slug, note.kind);

  return (
    <Container>
      <div className="detail-shell">
        <header className="detail-heading">
          <p className="detail-subtitle">{note.summary}</p>
          <h1>{note.title}</h1>
          <ContentMeta item={note} />
        </header>
        <article className="detail-card">
          <MarkdownRenderer content={content} />
        </article>
        <RelatedContent items={related} />
      </div>
    </Container>
  );
}
