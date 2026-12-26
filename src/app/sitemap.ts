import type { MetadataRoute } from 'next';
import { PROJECTS_BY_ROUTE } from '@/lib/constants';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/about', '/services', ...PROJECTS_BY_ROUTE.map(p => `/projects/${p.slug}`)];
  return paths.map(path => ({ url: siteUrl(path) }));
}
