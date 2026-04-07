import { ContentCard } from '@/components/content/content-card';
import { Container } from '@/components/site/container';
import { getAllEssays } from '@/lib/content/queries';

export default function EssaysPage() {
  const essays = getAllEssays();

  return (
    <Container>
      <div className="list-stack">
        <header className="list-heading">
          <h1>Essays</h1>
          <p>较完整的项目分析、复盘、方法总结和持续成形中的长文章。</p>
        </header>
        <div className="content-grid">
          {essays.map((essay) => (
            <ContentCard key={essay.slug} item={essay} />
          ))}
        </div>
      </div>
    </Container>
  );
}
