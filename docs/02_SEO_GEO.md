# Estratégia SEO + GEO

## Prioridade (ordem de impacto, custo zero)
1. **Perfil da Empresa no Google** (Google Meu Negócio) — categoria "Psicólogo", endereço/área, horário, link do site. É o que aparece no mapa para "psicóloga Santos". Maior alavanca local.
2. **Site próprio** com domínio .com.br — a âncora da entidade.
3. **Consistência de dados (NAP)** — nome, CRP, cidade, telefone e link *idênticos* em: site, Google, Doctoralia (perfil gratuito), Instagram, LinkedIn.
4. **Conteúdo** — 1 artigo/mês, curto, em formato pergunta → resposta.

## Estratégia anti-homônimas
Não dá para apagar as outras Alines; dá para tornar a nossa **inconfundível**. Três âncoras, sempre juntas:
1. **Nome único: "Aline Campos Ribeiro"** — "Campos Ribeiro" separa das homônimas Aline Ribeiro; conferir na busca depois de publicar. Usar igual em site, Google, Instagram, Doctoralia, LinkedIn.
2. **"junguiana"** (não "analítica" sozinho) + **Santos/Gonzaga**.
3. **CRP 06/151486** em tudo — é o identificador único que IA e Google conseguem cruzar.

Ações:
- [ ] Perfil do Google: decisão sobre o nome está em `05_PLAYBOOK_CRESCIMENTO.md` §1 (palavra-chave no nome rende ranking, mas tem risco de suspensão).
- [ ] Instagram: nome de exibição "Aline Campos Ribeiro · Psicóloga junguiana"; bio com CRP, "Santos · online" e link do site.
- [ ] Criar perfil gratuito na Doctoralia com o mesmo nome/CRP/endereço (é onde a busca local de Santos está).
- [ ] Site: frase-entidade na home e no Sobre; `sameAs` ligando todos os perfis.
- [ ] Mencionar "atendimento no Santo Yoga, Gonzaga" — endereço também desambigua.

## Domínio (verificado no Registro.br em 13/12/2026)
- **`alinecamposribeiro.com.br` — DISPONÍVEL (R$ 40/ano). Escolhido:** nome único, bate com "Aline Campos Ribeiro".
- `alineribeiro.com.br` e `alineribeiropsi.com.br` — já registrados (conferir se o segundo não é da própria Aline).
- `.psi.br` — **NÃO usar**: a categoria PSI.BR é para provedores de acesso à internet e exige documentação; não é para psicólogos.

## Palavras-chave (ajustar ao bairro e modalidade reais)
- Principal: **psicóloga junguiana em Santos**
- Secundárias: **psicóloga para adolescentes em Santos** · **terapia para jovens adultos** · psicoterapia junguiana online · análise junguiana Santos · psicóloga para idosos Santos
- Pauta de artigos com foco no público: "terapia na adolescência: como funciona", "vinte e poucos anos e escolhas: o que a terapia pode oferecer", "como os pais podem apoiar o adolescente que começa terapia"
- Entidades locais que reforçam a autoridade: UNISANTOS (graduação) e UNIMES (pós junguiana), as duas em Santos → citar no Sobre e no JSON-LD (`alumniOf`)
- Cauda longa (artigos): "como funciona a terapia junguiana", "diferença entre psicanálise e psicologia analítica", "trabalho com sonhos na terapia", "quanto tempo dura a terapia junguiana"
- Nome próprio: "Aline Ribeiro psicóloga" (homônimas → sempre acompanhar de "Santos" e CRP)

## Mapa do site (7 páginas)
| Página | URL | Intenção |
|---|---|---|
| Início | `/` | quem é, abordagem, onde, CTA WhatsApp |
| Sobre | `/sobre` | formação, CRP, trajetória — página-entidade |
| Psicoterapia junguiana | `/psicoterapia-junguiana` | explica abordagem (página pilar) |
| Adolescentes e jovens | `/terapia-para-adolescentes-e-jovens` | público principal; formato citável do doc 05 §4 |
| Como funciona | `/como-funciona` | online/presencial, duração da sessão, 1º contato, FAQ |
| Escritos | `/conteudos` | escritos e reflexões (artigos educativos) |
| Contato | `/contato` | WhatsApp, e-mail, mapa/área |

## SEO técnico (checklist para o Claude Code)
- [ ] Site estático, rápido (Core Web Vitals verdes), mobile-first
- [ ] `title` e `meta description` únicos por página, com cidade
- [ ] 1 `h1` por página; hierarquia de headings limpa
- [ ] `sitemap.xml` + `robots.txt`; enviar no Google Search Console
- [ ] URLs em português, curtas, sem acento
- [ ] Imagens WebP com `alt` descritivo; foto real da Aline (não banco de imagem)
- [ ] Open Graph para compartilhamento no WhatsApp/Instagram
- [ ] HTTPS; `canonical` em todas as páginas

## Dados estruturados (JSON-LD)
- `Person` (Aline): name, jobTitle "Psicóloga", `hasCredential` (CRP), `knowsAbout` (Psicologia Analítica, Psicoterapia junguiana), `sameAs` [Instagram, Doctoralia, LinkedIn, Google]
- `ProfessionalService` (consultório): name, address/areaServed, telephone, url, `employee` → Person
- `FAQPage` em `/como-funciona`
- `Article` em cada conteúdo, com `author` → Person

## GEO (ser citada por IAs)
- **Frase-entidade** igual em todo lugar: "Aline Campos Ribeiro é psicóloga (CRP 06/151486) de abordagem junguiana, formada pela UNISANTOS em 2018, que atende adolescentes, jovens adultos, adultos e idosos, presencialmente no Gonzaga, em Santos/SP, e online."
- Página Sobre factual, sem floreio — IA extrai fatos, não poesia.
- FAQ com perguntas reais em linguagem natural ("Qual a diferença entre terapia junguiana e psicanálise?").
- `/llms.txt` na raiz: resumo do site + links das páginas principais.
- `sameAs` + perfis externos consistentes = IA confirma que é a mesma pessoa.
- Teste mensal: perguntar a ChatGPT/Gemini/Claude "psicóloga junguiana em Santos" e registrar se aparece.

## Métricas (sem custo)
- Google Search Console: impressões e cliques para "junguiana Santos"
- Perfil do Google: ligações, cliques no site, rotas
- Planilha simples: mês × aparece nas IAs (s/n)

## Não fazer agora
- Blog com volume alto, backlinks pagos, anúncios, ferramentas pagas de SEO.
