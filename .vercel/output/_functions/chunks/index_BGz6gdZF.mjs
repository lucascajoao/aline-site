import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { A as renderTemplate, C as renderComponent, F as addAttribute, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import "./compiler_yW9g1jwX.mjs";
import { r as createComponent, t as $$Base } from "./Base_CmbGM_3W.mjs";
import { t as $$Paragrafos } from "./Paragrafos_CzRUMEk9.mjs";
import { i as listarEscritos, n as carregarPagina, r as dataBR } from "./textos_CJ_jPVaF.mjs";
import { a as linkMapa, c as profissional, i as linkInstagram, n as enderecoCompleto, o as linkWhatsApp } from "./profissional_DF5mMLwQ.mjs";
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const t = await carregarPagina("inicio");
	const textos = await listarEscritos(3);
	const foto = t.texto("foto");
	return renderTemplate`${renderComponent($$result, "Base", $$Base, { "largo": true }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="container-largo hero"><div><p class="chapeu">Psicóloga · abordagem junguiana · Santos/SP e online</p><h1>${t.texto("titulo")}</h1>${renderComponent($$result, "Paragrafos", $$Paragrafos, {
		"texto": t.texto("apresentacao"),
		"classe": "lead"
	})}<div class="acoes"><a class="botao"${addAttribute(linkWhatsApp, "href")}>Conversar pelo WhatsApp</a><a class="botao-linha" href="/como-funciona">Como funciona</a></div></div>${foto ? renderTemplate`<img class="foto"${addAttribute(foto, "src")}${addAttribute(`Retrato de ${profissional.nome}`, "alt")} width="440" height="550" fetchpriority="high">` : renderTemplate`<div class="foto-pendente" role="img" aria-label="Espaço para a foto da Aline">[FOTO PENDENTE]<br>retrato da Aline, luz natural</div>`}</section><section class="secao secao-areia"><div class="container-largo"><p class="chapeu">Para quem</p><h2>Quem eu atendo</h2><div class="grade"><article class="cartao cartao-destaque"><h3>Adolescentes</h3>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("adolescentes") })}<a href="/terapia-para-adolescentes-e-jovens">Terapia na adolescência</a></article><article class="cartao cartao-destaque"><h3>Jovens adultos</h3>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("jovens") })}<a href="/terapia-para-adolescentes-e-jovens#jovens-adultos">Terapia para jovens adultos</a></article><article class="cartao"><h3>Adultos e idosos</h3>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("adultos") })}<a href="/como-funciona">Como funciona</a></article></div><p class="meta" style="margin-top:1.5rem">Não atendo crianças.</p></div></section><section class="secao"><div class="container-largo duas-colunas"><div><p class="chapeu">A abordagem</p><h2>O que é a psicoterapia junguiana</h2></div><div>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("abordagem") })}<a class="botao-linha" href="/psicoterapia-junguiana">Entender a abordagem</a></div></div></section><section class="secao secao-areia"><div class="container-largo"><p class="chapeu">Como funciona</p><h2>Do primeiro contato às sessões</h2><ol class="passos"><li><strong>Primeiro contato</strong>${t.texto("passo1")}</li><li><strong>Primeira conversa</strong>${t.texto("passo2")}</li><li><strong>Sessões</strong>${t.texto("passo3")}</li></ol></div></section><section class="secao"><div class="container-largo"><p class="chapeu">Escritos e reflexões</p><h2>Para ler com calma</h2>${textos.length > 0 ? renderTemplate`<ul class="lista-textos">${textos.map((e) => renderTemplate`<li><a${addAttribute(`/conteudos/${e.slug}`, "href")}>${e.titulo}</a><p class="meta">${e.tipo} · ${dataBR(e.data)}</p></li>`)}</ul>` : renderTemplate`<p class="vazio">Os primeiros textos estão sendo preparados.</p>`}<p><a href="/conteudos">Ver todos os escritos</a></p></div></section><section class="secao secao-areia"><div class="container-largo duas-colunas"><div><p class="chapeu">Onde</p><h2>Santo Yoga, no Gonzaga</h2><p>${enderecoCompleto}</p><p>Atendimento também online.</p><a class="botao-linha"${addAttribute(linkMapa, "href")}>Ver no mapa</a></div><div><p class="chapeu">Instagram</p><h2>${profissional.instagram}</h2>${renderComponent($$result, "Paragrafos", $$Paragrafos, { "texto": t.texto("instagram") })}<a class="botao-linha"${addAttribute(linkInstagram, "href")}>Abrir o Instagram</a></div></div></section>` })}`;
}, "/src/pages/index.astro", void 0);
var $$file = "C:/Users/User/Documents/aline-site/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
