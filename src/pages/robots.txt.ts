import type { APIRoute } from 'astro';

// Libera buscadores e robôs de IA (docs/05 §5).
const robos = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended', 'Applebot'];

export const GET: APIRoute = ({ site }) => {
  const linhas = [
    ...robos.flatMap((r) => [`User-agent: ${r}`, 'Allow: /', 'Disallow: /admin', '']),
    'User-agent: *', 'Allow: /', 'Disallow: /admin', '',
    `Sitemap: ${new URL('/sitemap.xml', site)}`,
  ];
  return new Response(linhas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
