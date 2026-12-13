import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as listarEscritos } from "./textos_CJ_jPVaF.mjs";
import { t as paginas } from "./paginas_DdjuDVEf.mjs";
// src/pages/sitemap.xml.ts
var sitemap_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ site }) => {
	const textos = await listarEscritos();
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...paginas.map((pg) => ({ loc: new URL(pg.url, site).href })), ...textos.map((t) => ({
		loc: new URL(`/conteudos/${t.slug}`, site).href,
		lastmod: t.data
	}))].map((u) => `  <url><loc>${u.loc}</loc>${"lastmod" in u && u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>`;
	return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/sitemap.xml@_@ts
var page = () => sitemap_xml_exports;
export { page };
