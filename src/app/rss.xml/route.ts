import { buildRssXml } from '@/lib/content/rss';
import { siteConfig } from '@/lib/site-config';

export async function GET(request: Request) {
  const origin = new URL(request.url).origin || siteConfig.siteUrl;

  return new Response(buildRssXml(origin), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8'
    }
  });
}
