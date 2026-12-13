import { createClient } from '@supabase/supabase-js';

// Projeto Supabase "aline-site" (organização LJ, região São Paulo).
// A chave abaixo é a PUBLICÁVEL: pode ficar no código. Quem escreve no banco é decidido
// pelas regras de segurança (RLS): só usuários na tabela "admins" alteram textos, escritos e fotos.
export const SUPABASE_URL = 'https://mrubuupanqcnnxymqrvc.supabase.co';
export const SUPABASE_CHAVE_PUBLICA = 'sb_publishable_8dnQvXkD0TrWIyhcPnwIuQ_0HGGYNmV';

export const criarCliente = (opcoes?: { navegador?: boolean }) =>
  createClient(SUPABASE_URL, SUPABASE_CHAVE_PUBLICA, {
    auth: opcoes?.navegador
      ? { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' }
      : { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
