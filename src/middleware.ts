import { defineMiddleware } from 'astro:middleware';

// Páginas públicas ficam guardadas 1 minuto na Vercel: o site continua rápido
// e o que a Aline salva no painel aparece em até 1 minuto. O painel nunca é guardado.
export const onRequest = defineMiddleware(async (ctx, next) => {
  const resposta = await next();
  if (ctx.request.method === 'GET' && !ctx.url.pathname.startsWith('/admin') && resposta.status === 200 && !resposta.headers.has('Cache-Control')) {
    resposta.headers.set('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=600');
  }
  return resposta;
});
