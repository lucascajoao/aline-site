import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { A as renderTemplate, C as renderComponent, F as addAttribute, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import "./compiler_yW9g1jwX.mjs";
import { r as createComponent, t as $$Base } from "./Base_CmbGM_3W.mjs";
import { t as $$Paragrafos } from "./Paragrafos_CzRUMEk9.mjs";
import { n as carregarPagina } from "./textos_CJ_jPVaF.mjs";
import { a as linkMapa, c as profissional, i as linkInstagram, n as enderecoCompleto, o as linkWhatsApp } from "./profissional_DF5mMLwQ.mjs";
// src/pages/contato.astro
var contato_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contato,
	file: () => $$file,
	url: () => $$url
});
var $$Contato = createComponent(async ($$result, $$props, $$slots) => {
	const t = await carregarPagina("contato");
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"titulo": "Contato",
		"descricao": `Contato de ${profissional.nome}, psicóloga, CRP ${profissional.crp}, Santos/SP e online.`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="cabeca-pagina"><p class="chapeu">Contato</p><h1>Vamos conversar</h1>${renderComponent($$result, "Paragrafos", $$Paragrafos, {
		"texto": t.texto("abertura"),
		"classe": "lead"
	})}</header><div class="grade"><div class="cartao cartao-destaque"><h3>WhatsApp</h3><p>${profissional.contato.whatsappExibicao}</p><a class="botao"${addAttribute(linkWhatsApp, "href")}>Abrir conversa</a></div><div class="cartao"><h3>E-mail</h3><p><a${addAttribute(`mailto:${profissional.contato.email}`, "href")}>${profissional.contato.email}</a></p></div><div class="cartao"><h3>Instagram</h3><p><a${addAttribute(linkInstagram, "href")}>${profissional.instagram}</a></p></div></div><h2>Endereço</h2><p>${profissional.endereco.local}<br>${enderecoCompleto}</p><p><a class="botao-linha"${addAttribute(linkMapa, "href")}>Ver no mapa</a></p><p>Também atendo online.</p>` })}`;
}, "/src/pages/contato.astro", void 0);
var $$file = "C:/Users/User/Documents/aline-site/src/pages/contato.astro";
var $$url = "/contato";
// \0virtual:astro:page:src/pages/contato@_@astro
var page = () => contato_exports;
export { page };
