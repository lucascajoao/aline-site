import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { paginas } from '../data/paginas';

export const GET: APIRoute = async ({ site }) => {
  const textos = await getCollection('conteudos', (t) => !t.data.rascunho);
  const urls = [
    ...paginas.map((pg) => ({ loc: new URL(pg.url, site).href })),
    ...textos.map((t) => ({ loc: new URL(`/conteudos/${t.id}`, site).href, lastmod: t.data.data.toISOString().slice(0, 10) })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${'lastmod' in u && u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
