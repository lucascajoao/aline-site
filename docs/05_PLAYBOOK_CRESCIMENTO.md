# Playbook de crescimento — alavancas de maior retorno

> Premissa: zero mídia paga. Tudo aqui é compatível com `01_CRP_REGRAS.md`.
> Princípio: **Google local + IA leem a mesma coisa — dados consistentes, perfil forte, conteúdo citável.** Site é a sede; o Perfil do Google é a vitrine.

## 0. A verdade que muda o jogo
- O fator nº 1 do ranking local é a **categoria principal** do Perfil do Google; logo atrás vêm proximidade e **palavras-chave no nome do perfil** (Whitespark 2026). É por isso que o perfil atual aparece.
- Avaliações são o 2º maior bloco de fatores — **mas a Aline não pode pedir avaliação a paciente** (CRP). Concorrentes da Doctoralia ganham aí; nós ganhamos em todo o resto.
- Texto gerado por IA no perfil e keyword stuffing em descrição/posts agora são **fatores negativos e de risco de suspensão**. Escrever à mão, natural.
- ChatGPT e afins não fazem 1 busca: quebram a pergunta em **sub-perguntas** e citam quem responde a elas. Ter páginas que respondem cada pedaço > ter 1 página "perfeita".

## 1. Perfil do Google (impacto máximo, 2h de trabalho)
- [ ] Categoria principal **Psicólogo**; secundárias que existirem e forem verdadeiras (ex.: Psicoterapeuta).
- [ ] **Nome**: decisão de risco. Hoje "Psicóloga Aline Ribeiro | Analítica Junguiana em Santos" rende ranking, mas viola as diretrizes (concorrente pode denunciar → suspensão). Recomendação: **não adicionar mais nada agora**; quando o site estiver no ar e indexado, migrar para "Aline Saraiva Ribeiro – Psicóloga Junguiana" (meio-termo: nome real + descritor curto). Decisão do Lucas/Aline.
- [ ] Descrição (750 caracteres) escrita à mão, com a frase-entidade, público, Gonzaga, online.
- [ ] **Serviços** cadastrados um a um, com descrição: Psicoterapia para adolescentes · para jovens adultos · para adultos · para idosos · Atendimento online.
- [ ] Atributos: atendimento online, agendamento, acessibilidade (se houver).
- [ ] Link do site com UTM: `?utm_source=google&utm_medium=gbp` (separa tráfego do perfil no Analytics).
- [ ] Botão WhatsApp com mensagem pré-preenchida.
- [ ] **Posts semanais** (1 por semana, 3 linhas + link para artigo). Consistência > volume.
- [ ] Fotos novas 1x/mês (consultório, fachada do Santo Yoga, retrato). Geotag em foto é mito — não perder tempo.
- [ ] Avaliações que chegarem espontaneamente: responder com agradecimento genérico, **sem confirmar que a pessoa é paciente**.

## 2. Citações e consistência (NAP) — o "esquema" que IA mais usa
Mesmo nome, CRP, endereço, telefone e link em todos:
- [ ] **Bing Places** — o ChatGPT busca via Bing. Quase ninguém cadastra. Alavanca barata para GEO.
- [ ] **Apple Business Connect** — Apple Maps / Siri.
- [ ] **Doctoralia** (perfil gratuito) — é onde a busca de Santos está.
- [ ] Instagram, Facebook (página), LinkedIn — mesmo nome "Aline Saraiva Ribeiro".
- [ ] Site do **Santo Yoga**: pedir página/menção "Psicóloga parceira" com link → backlink local + endereço confirmado.

## 3. Autoridade local (links que valem ouro)
Prioridade por retorno/esforço:
1. **Santo Yoga** (link + post conjunto).
2. **Palestra para pais em escolas de Santos** sobre adolescência (Lucas tem acesso ao meio escolar) → página do evento no site da escola com link. Educativo = permitido pelo CRP.
3. **Imprensa local** (A Tribuna, portais de Santos): pauta sazonal — volta às aulas, vestibular, férias e tela, saúde mental de jovens. Psicóloga como fonte = link + menção que IA lê.
4. Ex-alunos UNISANTOS/UNIMES, eventos acadêmicos, podcasts locais.
Nada de compra de link, diretório lixo ou troca de link em massa.

## 4. Arquitetura de conteúdo que ranqueia e é citada
Além das 6 páginas do `02`, criar **páginas por público** (cada uma responde uma sub-pergunta):
- `/terapia-para-adolescentes-santos`
- `/terapia-para-jovens-adultos`
- `/terapia-para-adultos-e-idosos`
- `/terapia-online`
Formato de cada página (padrão citável):
1. Resposta direta em 2 frases no topo (o que a IA extrai).
2. H2 em forma de pergunta real ("Com que idade o adolescente pode começar terapia?", "Os pais participam?", "O que é sigilo na terapia do adolescente?").
3. Bloco "Como funciona com a Aline" (duração da sessão, online/presencial, primeiro contato).
4. FAQ com schema `FAQPage`.
5. Autor visível com CRP + data de atualização.
Artigos (1/mês): perguntas longas que pais e jovens fazem a ChatGPT. Ex.: "meu filho de 15 anos não quer ir à terapia, o que fazer", "terapia junguiana serve para ansiedade de vestibular" (sem prometer resultado).

## 5. GEO técnico (Claude Code implementa)
- [ ] `robots.txt` liberando robôs de IA: GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Bingbot.
- [ ] `llms.txt` na raiz.
- [ ] **Bing Webmaster Tools + IndexNow** (indexação imediata no Bing → ChatGPT).
- [ ] Google Search Console.
- [ ] JSON-LD `Person` com `alumniOf` (UNISANTOS, UNIMES), `hasCredential` (CRP), `sameAs` (todos os perfis do item 2).
- [ ] Página `/sobre` com dados factuais em lista (formação, ano, CRP, público, local) — formato que IA copia literalmente.

## 6. Ciclo de reaproveitamento (1 ideia → 4 peças, 1x/mês)
Artigo no site → carrossel no Instagram (com link na bio para o artigo, não Linktree) → post no Perfil do Google → resposta pronta para dúvidas no WhatsApp.

## 7. Conversão e medição
- [ ] CTA único: WhatsApp com texto pronto ("Olá, Aline. Vim pelo site e gostaria de saber sobre atendimento.").
- [ ] Botão "Ligar" e "Como chegar" no mobile.
- [ ] Analytics: GA4 (com aviso de cookies/LGPD) **ou** Cloudflare Web Analytics (sem cookie, sem banner — preferido).
- [ ] Planilha mensal: impressões Search Console · ações no Perfil do Google (ligações, WhatsApp, rotas) · teste nas IAs (ChatGPT, Gemini, Perplexity, Claude: "psicóloga junguiana em Santos", "psicóloga para adolescentes em Santos") → aparece s/n.
- Citação em IA demora semanas para aparecer após publicar; avaliar em ciclos de 3 meses.

## 8. Cronograma enxuto
| Semana | Entrega |
|---|---|
| 1 | Perfil do Google completo (item 1) + Bing Places + Apple + Doctoralia |
| 2–3 | Site fases 1–4 (`04_HANDOFF`) |
| 4 | Páginas por público + Search Console + Bing Webmaster |
| Mês 2 | Santo Yoga + 1ª pauta de imprensa/palestra; 1º artigo; ciclo do item 6 |
| Mês 3 | 1ª revisão de métricas; decidir renomear o perfil |

## Não fazer
Anúncio, compra de seguidores/avaliações, pedir avaliação a paciente, depoimento, preço no site, texto de IA colado sem edição, dezenas de páginas por bairro ("psicóloga Boqueirão", "psicóloga Embaré"...) — é spam e o Google pune.
