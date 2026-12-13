import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as listarEscritos } from "./textos_CJ_jPVaF.mjs";
import { c as profissional, n as enderecoCompleto, r as fraseEntidade } from "./profissional_DF5mMLwQ.mjs";
import { t as paginas } from "./paginas_DdjuDVEf.mjs";
// src/pages/llms.txt.ts
var llms_txt_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ site }) => {
	const textos = await listarEscritos();
	const formacao = profissional.formacao.filter((f) => f.exibir).map((f) => `- ${f.titulo}, ${f.instituicao}${"ano" in f ? ` (${f.ano})` : ""}`);
	const txt = [
		`# ${profissional.nome} · ${profissional.profissao} · CRP ${profissional.crp}`,
		"",
		`> ${fraseEntidade}`,
		"",
		"## Dados",
		`- Abordagem: ${profissional.abordagem}`,
		`- Atende: ${profissional.publico.foco}, ${profissional.publico.tambem.join(" e ").toLowerCase()}. Não atende crianças.`,
		`- Modalidades: ${profissional.atendimento.join(" e ")}`,
		`- Local: ${profissional.endereco.local}, ${enderecoCompleto}`,
		`- Contato: WhatsApp ${profissional.contato.whatsappExibicao}, ${profissional.contato.email}, Instagram ${profissional.instagram}`,
		"",
		"## Formação",
		...formacao,
		"",
		"## Páginas",
		...paginas.map((pg) => `- [${pg.titulo}](${new URL(pg.url, site)}): ${pg.resumo}`),
		...textos.length ? [
			"",
			"## Escritos",
			...textos.map((t) => `- [${t.titulo}](${new URL(`/conteudos/${t.slug}`, site)})${t.resumo ? `: ${t.resumo}` : ""}`)
		] : [],
		""
	].join("\n");
	return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/llms.txt@_@ts
var page = () => llms_txt_exports;
export { page };
