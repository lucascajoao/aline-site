import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { A as renderTemplate, C as renderComponent, F as addAttribute, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import "./compiler_yW9g1jwX.mjs";
import { n as schemaFaq, r as createComponent, t as $$Base } from "./Base_CmbGM_3W.mjs";
import { t as $$Paragrafos } from "./Paragrafos_CzRUMEk9.mjs";
import { n as carregarPagina } from "./textos_CJ_jPVaF.mjs";
import { c as profissional, o as linkWhatsApp } from "./profissional_DF5mMLwQ.mjs";
// src/pages/como-funciona.astro
var como_funciona_exports = /* @__PURE__ */ __exportAll({
	default: () => $$ComoFunciona,
	file: () => $$file,
	url: () => $$url
});
var $$ComoFunciona = createComponent(async ($$result, $$props, $$slots) => {
	const t = await carregarPagina("como-funciona");
	const faq = t.perguntas("perguntas");
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"titulo": "Como funciona",
		"descricao": `Como funciona a psicoterapia com ${profissional.nome}, psicóloga (CRP ${profissional.crp}): primeiro contato, sessões presenciais no Gonzaga, em Santos, e online.`,
		"schema": schemaFaq(faq)
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="cabeca-pagina"><p class="chapeu">Como funciona</p><h1>Como funciona a terapia</h1>${renderComponent($$result, "Paragrafos", $$Paragrafos, {
		"texto": t.texto("abertura"),
		"classe": "lead"
	})}</header><ol class="passos"><li><strong>Primeiro contato</strong>${t.texto("passo1")}</li><li><strong>Primeira conversa</strong>${t.texto("passo2")}</li><li><strong>Sessões</strong>${t.texto("passo3")}</li></ol><h2>Presencial ou online</h2>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("modalidades") })}<h2>Perguntas frequentes</h2><div class="faq">${faq.map((i) => renderTemplate`<details><summary>${i.pergunta}</summary>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": i.resposta })}</details>`)}</div><p class="acoes"><a class="botao"${addAttribute(linkWhatsApp, "href")}>Conversar pelo WhatsApp</a></p>` })}`;
}, "/src/pages/como-funciona.astro", void 0);
var $$file = "C:/Users/User/Documents/aline-site/src/pages/como-funciona.astro";
var $$url = "/como-funciona";
// \0virtual:astro:page:src/pages/como-funciona@_@astro
var page = () => como_funciona_exports;
export { page };
