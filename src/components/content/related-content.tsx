import type { PublicContent } from '@/types/content';

import { ContentCard } from './content-card';
import { ProjectCard } from './project-card';
import { SectionTitle } from './section-title';

type RelatedContentProps = {
  items: Array<PublicContent & { score?: number }>;
};

export function RelatedContent({ items }: RelatedContentProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="detail-section">
      <SectionTitle title="关联内容" eyebrow="Related" />
      <div className="content-grid">
        {items.map((item) =>
          item.kind === 'project' ? (
            <ProjectCard key={`${item.kind}-${item.slug}`} project={item} />
          ) : (
            <ContentCard key={`${item.kind}-${item.slug}`} item={item} />
          ),
        )}
      </div>
    </section>
  );
}
