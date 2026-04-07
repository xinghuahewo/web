import Link from 'next/link';

type TagListProps = {
  tags: string[];
};

export function TagList({ tags }: TagListProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <ul className="tag-list" aria-label="标签">
      {tags.map((tag) => (
        <li key={tag}>
          <Link className="tag-chip" href={`/tags/${encodeURIComponent(tag)}`}>
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
