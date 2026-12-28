import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Static pages are discovered automatically: any .astro file in src/pages
// that isn't a dynamic route ([id]) or the 404 page ends up in the sitemap.
const pageFiles = Object.keys(import.meta.glob('./**/*.astro'));

const staticPaths = pageFiles
  .filter((f) => !f.includes('[') && !f.endsWith('/404.astro'))
  .map((f) => f.replace(/^\./, '').replace(/\.astro$/, '').replace(/\/?index$/, ''))
  .map((p) => p || '/');

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set `site` in astro.config.mjs so the sitemap can build absolute URLs.');

  const services = await getCollection('services');
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const entries: { path: string; lastmod?: Date }[] = [
    ...staticPaths.map((path) => ({ path })),
    ...services.map((s) => ({ path: `/services/${s.id}` })),
    ...posts.map((p) => ({ path: `/blog/${p.id}`, lastmod: p.data.date })),
  ];

  const urls = entries
    .sort((a, b) => a.path.localeCompare(b.path))
    .map(({ path, lastmod }) => {
      const loc = escapeXml(new URL(path, site).href);
      const mod = lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : '';
      return `  <url><loc>${loc}</loc>${mod}</url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
