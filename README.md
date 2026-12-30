# Studio Dai Raupp

Site do Studio Dai Raupp, de Canoas/RS: apresenta a profissional e os procedimentos e leva o agendamento para o WhatsApp.

**No ar:** https://studio-dai-raupp.vercel.app

A própria administradora edita textos, fotos e campanhas em um painel protegido, sem mexer no código. O site não mostra preços: valores são combinados pelo WhatsApp.

## O que o site tem

- **Home** com apresentação da Dai, diferenciais, procedimentos, os 7 fatores da remoção de tatuagem, antes e depois e chamada para agendar
- **Campanhas promocionais** com período definido: aparecem na Home e nos cards dos procedimentos ligados e somem sozinhas
- **Procedimentos** com galeria, indicações, perguntas frequentes e agendamento por procedimento
- **Localização** com endereço, mapa e rota
- **Produtos** (em breve), escondida até ser marcada na aba "Seções" do painel
- **SEO:** páginas prontas do servidor, título e descrição por página, prévia de link no WhatsApp e no Instagram, sitemap e dados estruturados
- **Layout responsivo**, com menu lateral no celular

## Painel administrativo

Fica em `/admin`, com login por e-mail e senha. Cada aba tem o seu botão de salvar, e a mudança aparece no site na próxima visita.

| Aba | O que edita |
| --- | --- |
| Página inicial | Textos e fotos da Home |
| Seções | O que aparece no site: página Produtos e seções da Home |
| Campanhas | Promoções, com período, selo, foto e mensagem do WhatsApp |
| Procedimentos | Lista de procedimentos, com fotos, indicações e mensagem do WhatsApp |
| 7 fatores | Os fatores que influenciam a remoção de tatuagem |
| Perguntas | Perguntas frequentes da página Procedimentos |
| Contato e páginas | WhatsApp, Instagram, endereço, horário, rodapé e textos das outras páginas |
| Google e WhatsApp | Título e descrição no Google e foto da prévia do link |

As fotos são reduzidas e convertidas antes do envio.

## Tecnologias

- [Angular 21](https://angular.dev/) com componentes standalone, signals e SSR
- [Ionic 9](https://ionicframework.com/) para menu, ícones e avisos
- [Supabase](https://supabase.com/): banco de dados, login e fotos
- [Vitest](https://vitest.dev/) para os testes
- [Vercel](https://vercel.com/) para a publicação

## Como rodar

Você precisa do npm e do Node.js: 20 (a partir da 20.19), 22 (a partir da 22.12) ou 24 em diante.

```bash
npm ci
npm start
```

Abra `http://localhost:4200`.

> **Atenção:** não há um banco separado para testes. O site local usa o mesmo Supabase do site no ar, então o que for salvo no `/admin` local muda o site de verdade.

| Comando | Para que serve |
| --- | --- |
| `npm start` | Servidor de desenvolvimento, que recarrega ao salvar |
| `npm test` | Testes unitários (`npm test -- --watch=false` roda uma vez só) |
| `npm run build` | Versão de produção em `dist/studio-dai-raupp` |
| `npm run serve:ssr:studio-dai-raupp` | Serve o build com SSR em `http://localhost:4000` |

## Como funciona

1. A cada visita, o servidor busca o conteúdo no Supabase e devolve a página pronta.
2. O navegador reaproveita esse conteúdo, sem buscar de novo.
3. Se o banco não responder, o site usa o conteúdo padrão de `src/app/data/padrao.ts`. Nesse caso o painel bloqueia a edição, para não gravar o padrão por cima do que já existe.

O `/admin` roda só no navegador, onde fica a sessão da administradora.

```text
api/                  # função da Vercel que entrega as páginas renderizadas
public/               # logo e fotos padrão
src/server.ts         # servidor SSR, robots.txt e sitemap.xml
src/app/
├── admin/            # login, nova senha, painel e editores de cada aba
├── data/             # modelos e conteúdo padrão
├── pages/            # home, procedimentos, produtos, localização e 404
├── services/         # conteúdo, escrita do painel, login e SEO
├── shared/           # cliente do Supabase e peças reutilizadas
├── app.routes.ts     # rotas do site
└── config.ts         # endereço oficial do site
supabase/             # migrations e conteúdo inicial do banco
```

## Banco de dados

| Tabela | Conteúdo |
| --- | --- |
| `site_conteudo` | Blocos de texto em JSON: `home`, `contato`, `paginas`, `secoes` e `seo` |
| `procedimentos`, `perguntas`, `fatores` | Listas editadas no painel |
| `campanhas`, `campanha_procedimentos` | Campanhas e os procedimentos ligados a elas |
| `admins` | E-mails com acesso ao painel |

As fotos enviadas ficam no bucket público `imagens`.

**Segurança:** todas as tabelas usam Row-Level Security. A leitura do conteúdo é pública e a escrita só é aceita de quem está em `admins`, conferido no banco pela função `is_admin()`. A tabela `admins` não é acessível pelo site. A chave do Supabase que está em `src/app/shared/supabase.ts` é a pública, feita para ficar no navegador. Nunca coloque a chave `service_role` no código.

### Mudar a estrutura

Crie uma nova migration em `supabase/migrations` e nunca edite as antigas. Mantenha o padrão: RLS ligada, leitura pública e escrita só para `is_admin()`. O merge **não** aplica migrations: elas precisam ser rodadas no Supabase à parte.

### Montar um banco novo

1. No SQL Editor do Supabase, rode os arquivos de `supabase/migrations` em ordem e depois `supabase/seed.sql`.
2. Troque a URL e a chave pública em `src/app/shared/supabase.ts`.
3. Dê acesso à administradora, como abaixo.

### Dar acesso ao painel

1. No Supabase, crie o usuário em Authentication > Users.
2. No SQL Editor, cadastre o mesmo e-mail em letras minúsculas:

   ```sql
   insert into public.admins (email) values ('email@exemplo.com');
   ```

Para tirar o acesso, apague a linha de `admins`.

## Como contribuir

- Uma branch e um pull request por assunto: `feat/...`, `fix/...`, `chore/...` ou `docs/...`.
- Antes de abrir o PR, `npm run build` e `npm test` precisam passar.
- Textos da interface e commits em português.
- Todo conteúdo novo deve ser editável no painel e ter um valor em `src/app/data/padrao.ts`.
- Não coloque preços no site.

## Publicação

A Vercel publica o `master` automaticamente e cria uma prévia para cada pull request. A configuração está em `vercel.json`: fotos, JS e CSS são arquivos estáticos, e as páginas são geradas pela função `api/index.mjs`, em São Paulo.

### Trocar o domínio

1. Adicione o domínio no projeto da Vercel.
2. Mude `SITE_URL` em `src/app/config.ts`. É o único lugar: canonical, Open Graph, sitemap, robots.txt e dados estruturados usam esse valor.
3. No Supabase, em Authentication > URL Configuration, libere `https://NOVO-DOMINIO/admin/nova-senha`, para a recuperação de senha continuar funcionando.
