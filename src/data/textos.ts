// Leitura dos textos e escritos no Supabase (lado do servidor).
// Se o banco falhar, o site mostra os textos iniciais de campos.ts em vez de quebrar.
import { criarCliente } from './supabase';
import { valoresPadrao, type Pergunta } from './campos';

const supabase = criarCliente();

export type Textos = Record<string, string> & { _perguntas: Record<string, Pergunta[]> };

export async function carregarPagina(pagina: string) {
  const padrao = valoresPadrao(pagina);
  const { data } = await supabase.from('conteudo').select('dados').eq('pagina', pagina).maybeSingle();
  const salvo = (data?.dados ?? {}) as Record<string, unknown>;
  const t = { ...padrao, ...salvo };
  return {
    texto: (chave: string) => (typeof t[chave] === 'string' ? (t[chave] as string) : ''),
    perguntas: (chave: string) => (Array.isArray(t[chave]) ? (t[chave] as Pergunta[]).filter((p) => p.pergunta?.trim()) : []),
  };
}

export type Escrito = { slug: string; titulo: string; tipo: string; data: string; resumo: string; corpo: string };

export async function listarEscritos(limite?: number): Promise<Escrito[]> {
  let q = supabase.from('escritos').select('slug,titulo,tipo,data,resumo,corpo').eq('publicado', true).order('data', { ascending: false });
  if (limite) q = q.limit(limite);
  const { data } = await q;
  return (data ?? []) as Escrito[];
}

export async function buscarEscrito(slug: string): Promise<Escrito | null> {
  const { data } = await supabase.from('escritos').select('slug,titulo,tipo,data,resumo,corpo').eq('publicado', true).eq('slug', slug).maybeSingle();
  return (data as Escrito) ?? null;
}

// Data "2026-12-13" -> "13/12/2026", sem fuso horário mudar o dia.
export const dataBR = (iso: string) => iso.split('-').reverse().join('/');
