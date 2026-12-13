import { t as sequence, yt as defineMiddleware } from "./chunks/sequence_DW9L1p3M.mjs";
// src/middleware.ts
var onRequest$1 = defineMiddleware(async (ctx, next) => {
	const resposta = await next();
	if (ctx.request.method === "GET" && !ctx.url.pathname.startsWith("/admin") && resposta.status === 200 && !resposta.headers.has("Cache-Control")) resposta.headers.set("Cache-Control", "public, max-age=0, s-maxage=60, stale-while-revalidate=600");
	return resposta;
});
// \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
export { onRequest };
