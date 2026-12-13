import { A as renderTemplate, F as addAttribute, j as maybeRenderHead } from "./sequence_DW9L1p3M.mjs";
import { r as createComponent } from "./Base_CmbGM_3W.mjs";
import { t as createAstro } from "./compiler_yW9g1jwX.mjs";
import { a as paragrafos } from "./textos_CJ_jPVaF.mjs";
// src/components/Paragrafos.astro
createAstro("https://alinecamposribeiro.com.br");
var $$Paragrafos = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Paragrafos;
	const { texto, classe } = Astro.props;
	return renderTemplate`${paragrafos(texto).map((p) => renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(classe, "class")}>${p}</p>`)}`;
}, "/src/components/Paragrafos.astro", void 0);
export { $$Paragrafos as t };
