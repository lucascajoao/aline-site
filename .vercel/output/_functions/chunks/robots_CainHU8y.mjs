import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
// src/pages/robots.txt.ts
var robots_txt_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var robos = [
	"Googlebot",
	"Bingbot",
	"GPTBot",
	"OAI-SearchBot",
	"ChatGPT-User",
	"PerplexityBot",
	"ClaudeBot",
	"Claude-SearchBot",
	"Google-Extended",
	"Applebot"
];
var GET = ({ site }) => {
	const linhas = [
		...robos.flatMap((r) => [
			`User-agent: ${r}`,
			"Allow: /",
			"Disallow: /admin",
			""
		]),
		"User-agent: *",
		"Allow: /",
		"Disallow: /admin",
		"",
		`Sitemap: ${new URL("/sitemap.xml", site)}`
	];
	return new Response(linhas.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/robots.txt@_@ts
var page = () => robots_txt_exports;
export { page };
