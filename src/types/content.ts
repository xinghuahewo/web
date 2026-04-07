export type ContentKind = 'note' | 'essay' | 'project' | 'page';

type BaseContent = {
  kind: ContentKind;
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  draft: boolean;
  body: string;
};

export type Note = BaseContent & {
  kind: 'note';
  date: string;
  project?: string;
};

export type Essay = BaseContent & {
  kind: 'essay';
  date: string;
  series?: string;
  cover?: string;
  project?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = BaseContent & {
  kind: 'project';
  status: 'active' | 'paused' | 'archived';
  startedAt: string;
  updatedAt: string;
  featured: boolean;
  links: ProjectLink[];
};

export type PageContent = BaseContent & {
  kind: 'page';
};

export type PublicContent = Note | Essay | Project;
export type AnyContent = Note | Essay | Project | PageContent;

export type ContentCollection = {
  notes: Note[];
  essays: Essay[];
  projects: Project[];
  pages: PageContent[];
};

export type QueryOptions = {
  includeDrafts?: boolean;
};

export type SearchIndexItem = {
  slug: string;
  kind: PublicContent['kind'];
  title: string;
  summary: string;
  tags: string[];
  body: string;
  href: string;
};

export type SeriesGroup = {
  slug: string;
  title: string;
  summary: string;
  items: Essay[];
};

export type SeriesNavigation = {
  series: SeriesGroup;
  current: Essay;
  previous: Essay | null;
  next: Essay | null;
};

export type RssItem = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
};
