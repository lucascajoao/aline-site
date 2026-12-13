# Marca — Aline Campos Ribeiro (opção B aprovada)

Borboleta (psyché) dentro do círculo aberto. Paleta eucalipto. Texto do logo convertido em curvas (não depende de fonte instalada).

| Arquivo | Uso |
|---|---|
| `logo-horizontal.svg` / `.png` | cabeçalho do site, documentos (fundo claro) |
| `logo-horizontal-claro.svg` / `.png` | sobre fundo escuro `#22302E` (rodapé) |
| `logo-vertical.svg` / `.png` | assinatura, materiais centralizados |
| `simbolo.svg` / `.png` | símbolo sozinho, fundo transparente |
| `favicon.svg`, `favicon-32.png` | ícone da aba (só a borboleta) |
| `apple-touch-icon.png` (180), `icon-512.png`, `icon-app.svg` | ícone de celular / PWA |
| `icone-perfil.svg`, `icone-perfil-1080.png` | foto de perfil (Instagram, Google, Doctoralia) |
| `og-image.svg` / `.png` (1200×630) | prévia ao compartilhar link (WhatsApp, redes) |

## Cores
Fundo `#F1F4F3` · Texto `#22302E` · Eucalipto `#6E8C87` · Eucalipto escuro (links) `#46625D` · Lavanda `#B7AFC8` (só detalhe) · Linha `#DDE3E1`

## Fontes
Fraunces (nome/títulos) · Source Sans 3 (texto)

## Para o Claude Code
1. Atualizar `src/styles/tokens.css` com as cores acima (substituir creme/musgo/ocre).
2. Copiar `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`, `og-image.png` para `public/` e referenciar no layout.
3. Usar `logo-horizontal.svg` no cabeçalho (ou o símbolo + nome em texto HTML com Fraunces, para SEO).
