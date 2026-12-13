import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Hospedagem na Vercel: as páginas leem os textos do Supabase a cada visita (com cache de 1 minuto).
// Endereço do site: domínio escolhido (docs/02). Registrar no Registro.br e ligar na Vercel no lançamento.
export default defineConfig({
  site: 'https://alinecamposribeiro.com.br',
  output: 'server',
  adapter: vercel(),
});
