import type { Essay, Note, Project } from '@/types/content';

import { TagList } from './tag-list';

type ContentMetaProps = {
  item: Note | Essay | Project;
};

export function ContentMeta({ item }: ContentMetaProps) {
  const metaLabel = 'date' in item ? item.date : item.updatedAt;

  return (
    <div className="content-meta">
      <p className="content-meta-line">
        <span>{item.kind.toUpperCase()}</span>
        <span>{metaLabel}</span>
        {'status' in item ? <span>{item.status}</span> : null}
      </p>
      <TagList tags={item.tags} />
    </div>
  );
}
