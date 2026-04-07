export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://web.xinghuahewo.com',
  title: '个人实验室',
  description: '记录项目分析、实验过程与长期思考。',
  intro:
    '这里记录项目分析、实验过程和一些暂时还没想清楚的东西，先让内容长出来，再慢慢打磨结构。',
  navItems: [
    { href: '/', label: 'Home' },
    { href: '/notes', label: 'Notes' },
    { href: '/essays', label: 'Essays' },
    { href: '/projects', label: 'Projects' },
    { href: '/search', label: 'Search' },
    { href: '/about', label: 'About' }
  ] as const,
  homeSections: {
    notes: '最近笔记',
    essays: '最近文章',
    projects: '项目入口',
    now: '当前片段',
    search: '搜索内容'
  }
};
