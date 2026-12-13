# Site Aline Campos Ribeiro — Psicóloga junguiana (Santos/SP)

Site institucional estático. Objetivo: SEO local + GEO (ser citada por IAs), sem anúncio pago.

## Fonte da verdade
Os planos estão em `docs/`. Ler na ordem, **uma vez por sessão**, só o que a fase pedir:
- `docs/00_BRIEFING.md` — dados da Aline, problemas, pendências
- `docs/01_CRP_REGRAS.md` — regras éticas de publicidade (OBRIGATÓRIO para qualquer texto)
- `docs/02_SEO_GEO.md` — palavras-chave, mapa do site, schema
- `docs/03_IDENTIDADE_VISUAL.md` — cores, fontes, tom
- `docs/04_HANDOFF_CLAUDE_CODE.md` — stack, fases, critérios de pronto
- `docs/05_PLAYBOOK_CRESCIMENTO.md` — páginas por público, GEO técnico

## Regras fixas
- Stack (decidida em 13/12/2026): Astro com servidor na **Vercel** + **Supabase** (projeto `aline-site`, org LJ, São Paulo). CSS puro com variáveis. Sem frameworks de UI, sem bibliotecas de animação.
- Textos editáveis: definidos em `src/data/campos.ts` (com texto inicial) e salvos pela Aline no painel `/admin` (tabela `conteudo`). Escritos: tabela `escritos`. Fotos: bucket `fotos`.
- Segurança: só quem está na tabela `admins` altera algo (RLS). Cadastro público desligado; acesso só por convite.
- Páginas públicas têm cache de 1 minuto (`src/middleware.ts`).
- Dados da profissional (nome, CRP, endereço, contatos) só em `src/data/profissional.ts`. Nunca repetir hardcoded.
- Textos não confirmados: `[TEXTO PENDENTE]`. Nunca inventar formação, número, depoimento ou preço.
- Todo texto passa pelo checklist de `docs/01_CRP_REGRAS.md`.
- Trabalhar uma fase por sessão. Edições pontuais; não reescrever arquivos inteiros.
- Ao terminar cada fase: resumo de até 5 linhas + sugerir mensagem de commit.
- Português do Brasil, linguagem enxuta.
