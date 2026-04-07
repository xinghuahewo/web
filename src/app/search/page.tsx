import { SearchPanel } from '@/components/content/search-panel';
import { Container } from '@/components/site/container';
import { buildSearchIndex } from '@/lib/content/search';

export default function SearchPage() {
  const index = buildSearchIndex();

  return (
    <Container>
      <SearchPanel index={index} />
    </Container>
  );
}
