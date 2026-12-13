import { A as renderTemplate, C as renderComponent, D as renderSlot, F as addAttribute, I as unescapeHTML, M as renderHead, N as createRenderInstruction, Pt as InvalidComponentArgs, en as AstroError, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import { t as createAstro } from "./compiler_yW9g1jwX.mjs";
import { c as profissional, i as linkInstagram, o as linkWhatsApp, r as fraseEntidade, s as menu, t as descricaoPadrao } from "./profissional_DF5mMLwQ.mjs";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/components/Rodape.astro
var $$Rodape = createComponent(($$result, $$props, $$slots) => {
	const e = profissional.endereco;
	return renderTemplate`${maybeRenderHead($$result)}<footer class="rodape"><div class="container-largo"><p><strong>${profissional.nome}</strong> · ${profissional.profissao} · CRP ${profissional.crp}</p><p>${e.local} — ${e.rua}, ${e.bairro}, ${e.cidade}/${e.uf}, ${e.cep}</p><p>Atendimento ${profissional.atendimento.join(" e ").toLowerCase()}</p><p><a${addAttribute(linkWhatsApp, "href")}>WhatsApp ${profissional.contato.whatsappExibicao}</a> ·<a${addAttribute(`mailto:${profissional.contato.email}`, "href")}>${profissional.contato.email}</a> ·<a${addAttribute(linkInstagram, "href")}>Instagram ${profissional.instagram}</a></p><nav class="rodape-menu" aria-label="Rodapé">${menu.map((m) => renderTemplate`<a${addAttribute(m.href, "href")}>${m.rotulo}</a>`)}</nav><p class="rodape-aviso">Este site não oferece atendimento de urgência. Em caso de crise, ligue 188 (CVV, 24 horas) ou 192 (SAMU).</p></div></footer>`;
}, "/src/components/Rodape.astro", void 0);
// src/components/Marca.astro
var $$Marca = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<svg class="marca-simbolo" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M33 13.5A15 15 0 1 0 34.5 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></path><circle cx="34.5" cy="9.5" r="2" fill="var(--cor-acento)"></circle></svg>`;
}, "/src/components/Marca.astro", void 0);
// src/data/schema.ts
var e = profissional.endereco;
var schemaPessoa = (site) => ({
	"@type": "Person",
	"@id": `${site}/#aline`,
	name: profissional.nome,
	jobTitle: profissional.profissao,
	description: fraseEntidade,
	url: `${site}/sobre`,
	email: `mailto:${profissional.contato.email}`,
	telephone: `+${profissional.contato.whatsapp}`,
	knowsAbout: [
		"Psicologia Analítica",
		"Psicoterapia junguiana",
		"Psicoterapia de adolescentes",
		"Psicoterapia de jovens adultos"
	],
	hasCredential: {
		"@type": "EducationalOccupationalCredential",
		credentialCategory: "Registro profissional",
		name: `CRP ${profissional.crp}`,
		recognizedBy: {
			"@type": "Organization",
			name: "Conselho Regional de Psicologia de São Paulo (CRP-06)"
		}
	},
	alumniOf: [{
		"@type": "CollegeOrUniversity",
		name: "Universidade Católica de Santos (UNISANTOS)"
	}, {
		"@type": "CollegeOrUniversity",
		name: "Universidade Metropolitana de Santos (UNIMES)"
	}],
	workLocation: { "@id": `${site}/#consultorio` },
	sameAs: [...profissional.sameAs]
});
var schemaConsultorio = (site) => ({
	"@type": "ProfessionalService",
	"@id": `${site}/#consultorio`,
	name: `${profissional.nome} · ${profissional.profissao}`,
	description: fraseEntidade,
	url: `${site}/`,
	telephone: `+${profissional.contato.whatsapp}`,
	email: profissional.contato.email,
	address: {
		"@type": "PostalAddress",
		streetAddress: `${e.rua} (${e.local})`,
		addressLocality: e.cidade,
		addressRegion: e.uf,
		postalCode: e.cep,
		addressCountry: "BR"
	},
	areaServed: [{
		"@type": "City",
		name: "Santos"
	}, {
		"@type": "Country",
		name: "Brasil"
	}],
	employee: { "@id": `${site}/#aline` },
	sameAs: [...profissional.sameAs]
});
var schemaFaq = (itens) => {
	const respondidas = itens.filter((i) => !/PENDENTE|CONFIRMAR/.test(i.resposta));
	if (respondidas.length === 0) return [];
	return [{
		"@type": "FAQPage",
		mainEntity: respondidas.map((i) => ({
			"@type": "Question",
			name: i.pergunta,
			acceptedAnswer: {
				"@type": "Answer",
				text: i.resposta
			}
		}))
	}];
};
// src/layouts/Base.astro
createAstro("https://alinecamposribeiro.com.br");
var $$Base = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Base;
	const { titulo, descricao = descricaoPadrao, largo = false, tipo = "website", schema = [] } = Astro.props;
	const site = Astro.site.href.replace(/\/$/, "");
	const canonico = new URL(Astro.url.pathname, Astro.site).href;
	const jsonld = {
		"@context": "https://schema.org",
		"@graph": [
			schemaPessoa(site),
			schemaConsultorio(site),
			...schema
		]
	};
	const atual = Astro.url.pathname.replace(/\/$/, "") || "/";
	const ativo = (href) => href === "/" ? atual === "/" : atual.startsWith(href);
	const tituloCompleto = titulo ? `${titulo} | ${profissional.nome}` : `Psicóloga junguiana em Santos e online | ${profissional.nome} · CRP ${profissional.crp}`;
	return renderTemplate`<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${tituloCompleto}</title><meta name="description"${addAttribute(descricao, "content")}><link rel="canonical"${addAttribute(canonico, "href")}><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="sitemap" href="/sitemap.xml"><meta name="theme-color" content="#3E5146"><meta name="author"${addAttribute(profissional.nome, "content")}><meta property="og:type"${addAttribute(tipo, "content")}><meta property="og:locale" content="pt_BR"><meta property="og:site_name"${addAttribute(profissional.nome, "content")}><meta property="og:title"${addAttribute(tituloCompleto, "content")}><meta property="og:description"${addAttribute(descricao, "content")}><meta property="og:url"${addAttribute(canonico, "content")}><meta name="twitter:card" content="summary"><script type="application/ld+json">${unescapeHTML(JSON.stringify(jsonld))}<\/script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Source+Sans+3:wght@400;600&display=swap">${renderHead($$result)}</head><body><header class="cabecalho"><div class="container-largo cabecalho-linha"><a class="marca" href="/">${renderComponent($$result, "Marca", $$Marca, {})}<span><span class="marca-nome">${profissional.nome}</span><span class="marca-sub">${profissional.profissao} · CRP ${profissional.crp}</span></span></a><button class="menu-botao" type="button" aria-expanded="false" aria-controls="menu">Menu</button><nav id="menu" class="menu" aria-label="Principal"><ul>${menu.map((m) => renderTemplate`<li><a${addAttribute(m.href, "href")}${addAttribute(ativo(m.href) ? "page" : void 0, "aria-current")}>${m.rotulo}</a></li>`)}</ul></nav></div></header><main${addAttribute([largo ? "principal-largo" : "container"], "class:list")}>${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "Rodape", $$Rodape, {})}<a class="whatsapp-fixo"${addAttribute(linkWhatsApp, "href")}>WhatsApp</a>${renderScript($$result, "/src/layouts/Base.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "/src/layouts/Base.astro", void 0);
export { schemaFaq as n, createComponent as r, $$Base as t };
