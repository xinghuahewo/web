import { ProjectCard } from '@/components/content/project-card';
import { Container } from '@/components/site/container';
import { getAllProjects } from '@/lib/content/queries';

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Container>
      <div className="list-stack">
        <header className="list-heading">
          <h1>Projects</h1>
          <p>把项目当作主题节点来维护，记录状态、背景和相关内容，而不只是展示结果。</p>
        </header>
        <div className="content-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </Container>
  );
}
