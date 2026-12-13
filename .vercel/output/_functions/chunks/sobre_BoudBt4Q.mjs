import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { A as renderTemplate, C as renderComponent, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import "./compiler_yW9g1jwX.mjs";
import { r as createComponent, t as $$Base } from "./Base_CmbGM_3W.mjs";
import { t as $$Paragrafos } from "./Paragrafos_CzRUMEk9.mjs";
import { n as carregarPagina } from "./textos_CJ_jPVaF.mjs";
import { c as profissional, n as enderecoCompleto, r as fraseEntidade } from "./profissional_DF5mMLwQ.mjs";
// src/pages/sobre.astro
var sobre_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Sobre,
	file: () => $$file,
	url: () => $$url
});
var $$Sobre = createComponent(async ($$result, $$props, $$slots) => {
	const t = await carregarPagina("sobre");
	const formacao = profissional.formacao.filter((f) => f.exibir);
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"titulo": "Sobre: formação e trajetória",
		"descricao": `Formação, CRP ${profissional.crp} e dados profissionais de ${profissional.nome}, psicóloga junguiana no Gonzaga, em Santos/SP, e online.`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="cabeca-pagina"><p class="chapeu">Sobre</p><h1>${profissional.nome}</h1><p class="lead">${fraseEntidade}</p></header><h2>Dados profissionais</h2><dl class="fatos"><dt>Profissão</dt><dd>${profissional.profissao}</dd><dt>Registro</dt><dd>CRP ${profissional.crp}</dd><dt>Abordagem</dt><dd>${profissional.abordagem}</dd><dt>Atendo</dt><dd>${profissional.publico.foco}, ${profissional.publico.tambem.join(" e ").toLowerCase()}</dd><dt>Modalidades</dt><dd>${profissional.atendimento.join(" e ")}</dd><dt>Local</dt><dd>${profissional.endereco.local}, ${enderecoCompleto}</dd></dl><h2>Formação</h2><ul>${formacao.map((f) => renderTemplate`<li>${f.titulo} — ${f.instituicao}${"ano" in f ? `, ${f.ano}` : ""}</li>`)}</ul><h2>Trajetória</h2>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("trajetoria") })}<h2>Por que a abordagem junguiana</h2>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("porque") })}` })}`;
}, "/src/pages/sobre.astro", void 0);
var $$file = "C:/Users/User/Documents/aline-site/src/pages/sobre.astro";
var $$url = "/sobre";
// \0virtual:astro:page:src/pages/sobre@_@astro
var page = () => sobre_exports;
export { page };
