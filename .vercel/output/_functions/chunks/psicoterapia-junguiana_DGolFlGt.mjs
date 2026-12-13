import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { A as renderTemplate, C as renderComponent, F as addAttribute, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import "./compiler_yW9g1jwX.mjs";
import { r as createComponent, t as $$Base } from "./Base_CmbGM_3W.mjs";
import { t as $$Paragrafos } from "./Paragrafos_CzRUMEk9.mjs";
import { n as carregarPagina } from "./textos_CJ_jPVaF.mjs";
import { c as profissional, o as linkWhatsApp } from "./profissional_DF5mMLwQ.mjs";
// src/pages/psicoterapia-junguiana.astro
var psicoterapia_junguiana_exports = /* @__PURE__ */ __exportAll({
	default: () => $$PsicoterapiaJunguiana,
	file: () => $$file,
	url: () => $$url
});
var $$PsicoterapiaJunguiana = createComponent(async ($$result, $$props, $$slots) => {
	const t = await carregarPagina("abordagem");
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"titulo": "Psicoterapia junguiana em Santos e online",
		"descricao": `O que é a psicoterapia junguiana (psicologia analítica) e como funciona, com ${profissional.nome}, psicóloga (CRP ${profissional.crp}), em Santos/SP e online.`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="cabeca-pagina"><p class="chapeu">Abordagem</p><h1>Psicoterapia junguiana</h1>${renderComponent($$result, "Paragrafos", $$Paragrafos, {
		"texto": t.texto("abertura"),
		"classe": "lead"
	})}</header>${t.perguntas("secoes").map((i) => renderTemplate`<section><h2>${i.pergunta}</h2>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": i.resposta })}</section>`)}<p class="acoes"><a class="botao"${addAttribute(linkWhatsApp, "href")}>Conversar pelo WhatsApp</a></p><p class="autor">Texto de ${profissional.nome}, psicóloga, CRP ${profissional.crp}.</p>` })}`;
}, "/src/pages/psicoterapia-junguiana.astro", void 0);
var $$file = "C:/Users/User/Documents/aline-site/src/pages/psicoterapia-junguiana.astro";
var $$url = "/psicoterapia-junguiana";
// \0virtual:astro:page:src/pages/psicoterapia-junguiana@_@astro
var page = () => psicoterapia_junguiana_exports;
export { page };
