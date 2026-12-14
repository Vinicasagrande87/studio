import { createClient } from '@supabase/supabase-js';

// URL e chave PÚBLICA do projeto (podem ficar no frontend).
// A segurança vem das regras RLS do banco: só a admin consegue alterar dados.
export const SUPABASE_URL = 'https://rzpdveolcfjogjfqwhyd.supabase.co';
export const SUPABASE_CHAVE_PUBLICA = 'sb_publishable_afFlz3P0dq-TXORRytI27g_CJl9IQ_f';

export const BUCKET_IMAGENS = 'imagens';

export const supabase = createClient(SUPABASE_URL, SUPABASE_CHAVE_PUBLICA);
