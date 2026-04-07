import Link from 'next/link';

import { siteConfig } from '@/lib/site-config';

export function SiteNav() {
  return (
    <nav aria-label="Primary">
      <ul className="site-nav-list">
        {siteConfig.navItems.map((item) => (
          <li key={item.href}>
            <Link className="site-nav-link" href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
