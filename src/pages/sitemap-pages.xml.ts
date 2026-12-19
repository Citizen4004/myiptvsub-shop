import type { APIRoute } from 'astro';
import { BLOG_CATEGORIES, DEVICE_GUIDES, SITE, withTrailingSlash } from '../data/site';

export const prerender = true;

export const GET: APIRoute = async () => {
  const lastmod = '2026-12-19';
  const staticPages = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/pricing/', priority: '0.9', changefreq: 'weekly' },
    { path: '/free-trial/', priority: '0.9', changefreq: 'weekly' },
    { path: '/4k-iptv/', priority: '0.8', changefreq: 'monthly' },
    { path: '/channels/', priority: '0.8', changefreq: 'monthly' },
    { path: '/compare/iptv-vs-cable/', priority: '0.8', changefreq: 'monthly' },
    { path: '/setup-guide/', priority: '0.8', changefreq: 'monthly' },
    ...DEVICE_GUIDES.map((g) => ({ path: withTrailingSlash(g.href), priority: '0.7', changefreq: 'monthly' })),
    { path: '/faq/', priority: '0.7', changefreq: 'monthly' },
    { path: '/about/', priority: '0.6', changefreq: 'monthly' },
    { path: '/contact/', priority: '0.7', changefreq: 'monthly' },
    { path: '/refund-policy/', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms/', priority: '0.4', changefreq: 'yearly' },
    { path: '/privacy-policy/', priority: '0.4', changefreq: 'yearly' },
    { path: '/disclaimer/', priority: '0.4', changefreq: 'yearly' },
    { path: '/blog/', priority: '0.9', changefreq: 'daily' },
    ...BLOG_CATEGORIES.map((c) => ({ path: `/blog/category/${c.slug}/`, priority: '0.7', changefreq: 'weekly' })),
  ];

  const urls = staticPages
    .map(
      (p) => `  <url>
    <loc>${SITE.domain}${withTrailingSlash(p.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
