import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { profissional as p, fraseEntidade, enderecoCompleto } from '../data/profissional';
import { paginas } from '../data/paginas';

// Resumo do site para IAs (padrão llms.txt), gerado a partir de profissional.ts.
export const GET: APIRoute = async ({ site }) => {
  const textos = await getCollection('conteudos', (t) => !t.data.rascunho);
  const formacao = p.formacao.filter((f) => f.exibir).map((f) => `- ${f.titulo}, ${f.instituicao}${'ano' in f ? ` (${f.ano})` : ''}`);
  const txt = [
    `# ${p.nome} · ${p.profissao} · CRP ${p.crp}`,
    '',
    `> ${fraseEntidade}`,
    '',
    '## Dados',
    `- Abordagem: ${p.abordagem}`,
    `- Atende: ${p.publico.foco}, ${p.publico.tambem.join(' e ').toLowerCase()}. Não atende crianças.`,
    `- Modalidades: ${p.atendimento.join(' e ')}`,
    `- Local: ${p.endereco.local}, ${enderecoCompleto}`,
    `- Contato: WhatsApp ${p.contato.whatsappExibicao}, ${p.contato.email}, Instagram ${p.instagram}`,
    '',
    '## Formação',
    ...formacao,
    '',
    '## Páginas',
    ...paginas.map((pg) => `- [${pg.titulo}](${new URL(pg.url, site)}): ${pg.resumo}`),
    ...(textos.length ? ['', '## Escritos', ...textos.map((t) => `- [${t.data.titulo}](${new URL(`/conteudos/${t.id}`, site)})${t.data.resumo ? `: ${t.data.resumo}` : ''}`)] : []),
    '',
  ].join('\n');
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
