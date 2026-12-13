# Handoff para o Claude Code

> **Atualização 13/12/2026:** a stack mudou para Astro + Vercel + Supabase, com painel `/admin` próprio (login por convite). Ver CLAUDE.md. O texto abaixo é o plano original.

## Stack (mesma lógica do lucasjoao.com.br — reaproveitar aprendizado)
- **Astro** (site estático) + Content Collections em Markdown para `/conteudos`
- Hospedagem **GitHub Pages** (grátis) + domínio do Registro.br
- **Pages CMS** opcional, para a Aline publicar artigos sem mexer em código
- Sem banco, sem login, sem formulário com backend (contato = link WhatsApp/mailto) → zero LGPD extra além de aviso de privacidade simples
- Fonte única dos dados da Aline: `src/data/profissional.ts` (nome, CRP, cidade, contatos, sameAs). Rodapé, schema e páginas leem dali → muda em 1 lugar.

## Fases (uma por sessão, commit ao fim de cada)
1. **Esqueleto**: projeto Astro, layout base, tokens de cor/fonte do `03`, rodapé com CRP, `profissional.ts`.
2. **Páginas**: as 6 do mapa do `02`, com textos placeholder marcados `[TEXTO PENDENTE]`.
3. **SEO técnico**: metas, JSON-LD, sitemap, robots, llms.txt, OG.
4. **Deploy**: GitHub Pages + DNS Registro.br + Search Console.
5. **Textos finais**: entram depois de revisados pela Aline (checklist do `01`).

Fases extras (depois da 4): **páginas por público** e **GEO técnico** do `05_PLAYBOOK_CRESCIMENTO.md` §4–5 (robots com robôs de IA, IndexNow/Bing, Cloudflare Web Analytics).

## Regras para economizar tokens
- Ler **só** estes 6 MDs no início; não reexplorar o repositório inteiro a cada sessão.
- Editar arquivos pontualmente; nunca reescrever arquivo inteiro para mudar uma linha.
- Não gerar imagens nem logos — vêm prontos do Canva.
- Não instalar bibliotecas de UI/animação; CSS puro com variáveis.
- Lições do portfólio: DNS do Registro.br pode demorar a propagar (não ficar re-testando); subir arquivos pelo site do GitHub se não houver conector.
- Ao fim de cada fase: listar o que mudou em 5 linhas, nada mais.

## Critérios de pronto
- Lighthouse ≥ 95 em Performance, SEO e Acessibilidade
- CRP visível em todas as páginas
- Nenhum texto viola o checklist do `01_CRP_REGRAS.md`
- Rich Results Test do Google valida Person, ProfessionalService e FAQPage
