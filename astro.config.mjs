import { defineConfig } from 'astro/config';

// O domínio definitivo entra na Fase 4 (deploy).
// Endereço do site. PROVISÓRIO: domínio preferido do docs/02, ainda não registrado.
// Na Fase 4 (deploy), trocar aqui pelo domínio definitivo; canonical, sitemap e schema se ajustam sozinhos.
export default defineConfig({
  site: 'https://alineribeiro.psi.br',
});
