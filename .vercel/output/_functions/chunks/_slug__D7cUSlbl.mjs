import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { A as renderTemplate, C as renderComponent, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import { t as createAstro } from "./compiler_yW9g1jwX.mjs";
import { r as createComponent, t as $$Base } from "./Base_CmbGM_3W.mjs";
import { a as paragrafos, r as dataBR, t as buscarEscrito } from "./textos_CJ_jPVaF.mjs";
import { c as profissional } from "./profissional_DF5mMLwQ.mjs";
// src/pages/conteudos/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://alinecamposribeiro.com.br");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const e = await buscarEscrito(Astro.params.slug ?? "");
	if (!e) return new Response(null, { status: 404 });
	const blocos = paragrafos(e.corpo).map((b) => b.startsWith("## ") ? { sub: b.slice(3) } : { p: b });
	const site = Astro.site.href.replace(/\/$/, "");
	const artigo = {
		"@type": "Article",
		headline: e.titulo,
		description: e.resumo || void 0,
		datePublished: e.data,
		inLanguage: "pt-BR",
		author: { "@id": `${site}/#aline` },
		mainEntityOfPage: new URL(Astro.url.pathname, Astro.site).href
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"titulo": e.titulo,
		"descricao": e.resumo || e.titulo,
		"tipo": "article",
		"schema": [artigo]
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="cabeca-pagina"><p class="chapeu">${e.tipo}</p><h1>${e.titulo}</h1><p class="meta">${dataBR(e.data)}</p></header><article>${blocos.map((b) => "sub" in b ? renderTemplate`<h2>${b.sub}</h2>` : renderTemplate`<p>${b.p}</p>`)}</article><p class="autor">Texto de ${profissional.nome}, psicóloga, CRP ${profissional.crp}.</p>` })}`;
}, "/src/pages/conteudos/[slug].astro", void 0);
var $$file = "C:/Users/User/Documents/aline-site/src/pages/conteudos/[slug].astro";
var $$url = "/conteudos/[slug]";
// \0virtual:astro:page:src/pages/conteudos/[slug]@_@astro
var page = () => _slug__exports;
export { page };
