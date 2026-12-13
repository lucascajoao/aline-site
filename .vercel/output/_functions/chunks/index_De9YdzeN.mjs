import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { A as renderTemplate, C as renderComponent, F as addAttribute, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import "./compiler_yW9g1jwX.mjs";
import { r as createComponent, t as $$Base } from "./Base_CmbGM_3W.mjs";
import { t as $$Paragrafos } from "./Paragrafos_CzRUMEk9.mjs";
import { i as listarEscritos, n as carregarPagina, r as dataBR } from "./textos_CJ_jPVaF.mjs";
import { c as profissional } from "./profissional_DF5mMLwQ.mjs";
// src/pages/conteudos/index.astro
var conteudos_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const t = await carregarPagina("escritos");
	const textos = await listarEscritos();
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"titulo": "Escritos e reflexões",
		"descricao": `Escritos e reflexões de ${profissional.nome}, psicóloga junguiana (CRP ${profissional.crp}) em Santos/SP.`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="cabeca-pagina"><p class="chapeu">Escritos</p><h1>Escritos e reflexões</h1>${renderComponent($$result, "Paragrafos", $$Paragrafos, {
		"texto": t.texto("abertura"),
		"classe": "lead"
	})}</header>${textos.length > 0 ? renderTemplate`<ul class="lista-textos">${textos.map((e) => renderTemplate`<li><a${addAttribute(`/conteudos/${e.slug}`, "href")}>${e.titulo}</a><p class="meta">${e.tipo} · ${dataBR(e.data)}</p>${e.resumo && renderTemplate`<p>${e.resumo}</p>`}</li>`)}</ul>` : renderTemplate`<p class="vazio">Os primeiros textos estão sendo preparados.</p>`}` })}`;
}, "/src/pages/conteudos/index.astro", void 0);
var $$file = "C:/Users/User/Documents/aline-site/src/pages/conteudos/index.astro";
var $$url = "/conteudos";
// \0virtual:astro:page:src/pages/conteudos/index@_@astro
var page = () => conteudos_exports;
export { page };
