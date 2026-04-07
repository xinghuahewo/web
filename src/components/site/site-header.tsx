import Link from 'next/link';

import { siteConfig } from '@/lib/site-config';

import { Container } from './container';
import { SiteNav } from './site-nav';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container wide>
        <div className="site-header-inner">
          <Link className="site-brand" href="/">
            <span className="site-brand-mark" aria-hidden="true">
              □
            </span>
            <span>
              <strong>{siteConfig.title}</strong>
              <small>{siteConfig.description}</small>
            </span>
          </Link>
          <SiteNav />
        </div>
      </Container>
    </header>
  );
}
