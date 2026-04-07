import { ContentCard } from '@/components/content/content-card';
import { ProjectCard } from '@/components/content/project-card';
import { SectionTitle } from '@/components/content/section-title';
import { TagList } from '@/components/content/tag-list';
import { Container } from '@/components/site/container';
import { getAllEssays, getAllNotes, getAllTags, getFeaturedProjects } from '@/lib/content/queries';
import { siteConfig } from '@/lib/site-config';

export default function HomePage() {
  const notes = getAllNotes().slice(0, 4);
  const essays = getAllEssays().slice(0, 4);
  const projects = getFeaturedProjects().slice(0, 3);
  const themes = getAllTags().slice(0, 5);

  return (
    <Container>
      <div className="page-shell">
        <section className="hero-card">
          <p className="hero-label">Digital Garden</p>
          <h1 className="hero-title">{siteConfig.title}</h1>
          <p>{siteConfig.intro}</p>
        </section>

        <section className="grid-two">
          <div className="status-card">
            <SectionTitle title="长期主题" eyebrow="Themes" />
            <TagList tags={themes} />
          </div>
          <div className="status-card">
            <SectionTitle title={siteConfig.homeSections.now} eyebrow="Now" />
            <ul>
              <li>把个人网站当作长期内容系统来建设。</li>
              <li>持续记录项目分析和实验过程。</li>
              <li>优先做出一个愿意持续更新的稳定容器。</li>
            </ul>
          </div>
        </section>

        <section className="status-card">
          <SectionTitle title={siteConfig.homeSections.search} href="/search" eyebrow="Search" />
          <p>当内容逐渐变多时，可以从标签、项目名或关键词直接回到之前写过的内容。</p>
        </section>

        <section>
          <SectionTitle title={siteConfig.homeSections.notes} href="/notes" eyebrow="Latest Notes" />
          <div className="content-grid">
            {notes.map((note) => (
              <ContentCard key={note.slug} item={note} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title={siteConfig.homeSections.essays} href="/essays" eyebrow="Latest Essays" />
          <div className="content-grid">
            {essays.map((essay) => (
              <ContentCard key={essay.slug} item={essay} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title={siteConfig.homeSections.projects} href="/projects" eyebrow="Featured Projects" />
          <div className="content-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
