-- Visitantes não logados não precisam consultar is_admin().
revoke execute on function public.is_admin() from anon;
