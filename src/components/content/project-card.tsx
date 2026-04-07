import Link from 'next/link';

import type { Project } from '@/types/content';

import { ContentMeta } from './content-meta';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="content-card project-card">
      <ContentMeta item={project} />
      <h3>
        <Link href={`/projects/${project.slug}`}>{project.title}</Link>
      </h3>
      <p>{project.summary}</p>
      {project.links[0] ? (
        <a className="inline-link" href={project.links[0].href} target="_blank" rel="noreferrer">
          {project.links[0].label}
        </a>
      ) : null}
    </article>
  );
}
