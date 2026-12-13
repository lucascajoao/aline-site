# Site Aline Saraiva Ribeiro — Psicóloga junguiana (Santos/SP)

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
- Stack: Astro estático + CSS puro com variáveis. Sem frameworks de UI, sem bibliotecas de animação.
- Dados da profissional só em `src/data/profissional.ts`. Nunca repetir CRP/nome/endereço hardcoded.
- Textos não confirmados: `[TEXTO PENDENTE]`. Nunca inventar formação, número, depoimento ou preço.
- Todo texto passa pelo checklist de `docs/01_CRP_REGRAS.md`.
- Trabalhar uma fase por sessão. Edições pontuais; não reescrever arquivos inteiros.
- Ao terminar cada fase: resumo de até 5 linhas + sugerir mensagem de commit.
- Português do Brasil, linguagem enxuta.
