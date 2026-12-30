import { createClient } from '@supabase/supabase-js';

// URL e chave PÚBLICA do projeto (podem ficar no frontend).
// A segurança vem das regras RLS do banco: só a admin consegue alterar dados.
export const SUPABASE_URL = 'https://rzpdveolcfjogjfqwhyd.supabase.co';
export const SUPABASE_CHAVE_PUBLICA = 'sb_publishable_afFlz3P0dq-TXORRytI27g_CJl9IQ_f';

export const BUCKET_IMAGENS = 'imagens';

// A sessão da administradora só existe no navegador; no servidor o acesso é sempre anônimo.
const noNavegador = typeof window !== 'undefined';

export const supabase = createClient(SUPABASE_URL, SUPABASE_CHAVE_PUBLICA, {
  auth: {
    persistSession: noNavegador,
    autoRefreshToken: noNavegador,
    detectSessionInUrl: noNavegador,
  },
});
