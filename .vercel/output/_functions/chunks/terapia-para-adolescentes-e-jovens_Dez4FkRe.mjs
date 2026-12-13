import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { A as renderTemplate, C as renderComponent, F as addAttribute, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import "./compiler_yW9g1jwX.mjs";
import { n as schemaFaq, r as createComponent, t as $$Base } from "./Base_CmbGM_3W.mjs";
import { t as $$Paragrafos } from "./Paragrafos_CzRUMEk9.mjs";
import { n as carregarPagina } from "./textos_CJ_jPVaF.mjs";
import { c as profissional, o as linkWhatsApp } from "./profissional_DF5mMLwQ.mjs";
// src/pages/terapia-para-adolescentes-e-jovens.astro
var terapia_para_adolescentes_e_jovens_exports = /* @__PURE__ */ __exportAll({
	default: () => $$TerapiaParaAdolescentesEJovens,
	file: () => $$file,
	url: () => $$url
});
var $$TerapiaParaAdolescentesEJovens = createComponent(async ($$result, $$props, $$slots) => {
	const t = await carregarPagina("adolescentes");
	const faq = t.perguntas("perguntas");
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"titulo": "Terapia para adolescentes e jovens adultos em Santos",
		"descricao": `Psicoterapia junguiana para adolescentes e jovens adultos com ${profissional.nome}, psicóloga (CRP ${profissional.crp}), no Gonzaga, em Santos/SP, e online.`,
		"schema": schemaFaq(faq.map((i) => ({
			pergunta: i.pergunta,
			resposta: i.resposta
		})))
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="cabeca-pagina"><p class="chapeu">Adolescentes e jovens adultos</p><h1>Terapia para adolescentes e jovens adultos em Santos e online</h1>${renderComponent($$result, "Paragrafos", $$Paragrafos, {
		"texto": t.texto("abertura"),
		"classe": "lead"
	})}</header><h2>Adolescentes</h2>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("adolescentes") })}<h2 id="jovens-adultos">Jovens adultos</h2>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("jovens") })}<h2>Como funciona comigo</h2><ul><li>Sessões presenciais no Gonzaga, em Santos, ou online.</li><li>Duração da sessão: ${t.texto("duracao")}</li><li>Primeiro contato pelo WhatsApp ou e-mail.</li></ul><h2>Perguntas frequentes</h2><div class="faq">${faq.map((i) => renderTemplate`<details><summary>${i.pergunta}</summary>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": i.resposta })}</details>`)}</div><p class="acoes"><a class="botao"${addAttribute(linkWhatsApp, "href")}>Conversar pelo WhatsApp</a></p><p class="autor">Texto de ${profissional.nome}, psicóloga, CRP ${profissional.crp}.</p>` })}`;
}, "/src/pages/terapia-para-adolescentes-e-jovens.astro", void 0);
var $$file = "C:/Users/User/Documents/aline-site/src/pages/terapia-para-adolescentes-e-jovens.astro";
var $$url = "/terapia-para-adolescentes-e-jovens";
// \0virtual:astro:page:src/pages/terapia-para-adolescentes-e-jovens@_@astro
var page = () => terapia_para_adolescentes_e_jovens_exports;
export { page };
