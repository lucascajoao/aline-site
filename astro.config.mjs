import { defineConfig } from 'astro/config';

// O domínio definitivo entra na Fase 4 (deploy).
// Endereço do site. Domínio escolhido (docs/02); registrar no Registro.br antes da Fase 4.
// Na Fase 4 (deploy), trocar aqui pelo domínio definitivo; canonical, sitemap e schema se ajustam sozinhos.
export default defineConfig({
  site: 'https://alinecamposribeiro.com.br',
});
