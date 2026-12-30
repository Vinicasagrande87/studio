# Studio Raupp

Site institucional do Studio Raupp, desenvolvido para apresentar a profissional, os procedimentos e facilitar o agendamento pelo WhatsApp.

O conteúdo do site pode ser atualizado pela própria administradora em um painel protegido, sem precisar alterar o código.

## O que o site tem

- **Home** com apresentação da Dai, diferenciais, procedimentos em destaque, antes/depois e chamada para agendamento
- **Página de procedimentos** com galeria, indicações, perguntas frequentes e agendamento por procedimento
- **Página de localização** com endereço, mapa e rota
- **Página de produtos** (em breve) e página 404 personalizada
- **Botões flutuantes** de WhatsApp e Instagram
- **Layout responsivo** com menu lateral no celular e navegação no desktop
- **Identidade visual** em bordô e dourado, com as fontes Cormorant e Poppins

## Painel administrativo

A rota `/admin` reúne, em abas, a edição de textos, fotos, procedimentos, fatores, perguntas frequentes e dados de contato.

- Login e recuperação de senha pelo Supabase Auth
- Envio de fotos com redução e conversão para WebP
- WhatsApp e Instagram editáveis em campos simples
- Segurança com Row-Level Security (RLS): leitura pública e escrita apenas para e-mails cadastrados na tabela `admins`
- Conteúdo padrão no código como reserva, caso o banco não responda

As migrations e o conteúdo inicial do banco ficam na pasta `supabase/`.

## Tecnologias

- [Angular 21](https://angular.dev/) com componentes standalone
- [Ionic 9](https://ionicframework.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Supabase](https://supabase.com/) (banco de dados, autenticação e armazenamento de fotos)
- [Vitest](https://vitest.dev/) para testes unitários
- [Vercel](https://vercel.com/) para publicação

## Como rodar localmente

Pré-requisitos: Node.js e npm.

```bash
npm ci
npm start
```

Depois, abra `http://localhost:4200/` no navegador. A aplicação recarrega automaticamente ao salvar alterações nos arquivos.

## Outros comandos

```bash
npm run build   # gera a versão de produção em dist/
npm test        # roda os testes unitários
```

## Estrutura principal

```text
src/app/
├── admin/      # login, recuperação de senha e painel de edição
├── data/       # conteúdo padrão e dados dos procedimentos
├── pages/      # home, procedimentos, produtos e página 404
├── services/   # autenticação e acesso ao Supabase
└── shared/     # componentes e dados compartilhados
supabase/       # migrations e conteúdo inicial do banco
```

## Publicação

O projeto está configurado para a Vercel pelo arquivo `vercel.json`, com build do Angular e redirecionamento das rotas para o `index.html` (SPA).
