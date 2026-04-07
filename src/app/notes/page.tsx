import { ContentCard } from '@/components/content/content-card';
import { Container } from '@/components/site/container';
import { getAllNotes } from '@/lib/content/queries';

export default function NotesPage() {
  const notes = getAllNotes();

  return (
    <Container>
      <div className="list-stack">
        <header className="list-heading">
          <h1>Notes</h1>
          <p>低门槛记录判断、碎片、过程和那些暂时还没长成文章的东西。</p>
        </header>
        <div className="content-grid">
          {notes.map((note) => (
            <ContentCard key={note.slug} item={note} />
          ))}
        </div>
      </div>
    </Container>
  );
}
