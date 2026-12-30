-- Conteúdo inicial do site (o mesmo que estava fixo no código).
-- Imagens com nome simples (ex.: home.png) vêm da pasta public/ do site;
-- as enviadas pelo /admin ficam no bucket "imagens" com URL completa.

insert into public.site_conteudo (chave, dados) values
('home', $j${
  "heroEyebrow": "Remoção a laser · Regeneração dos fios",
  "heroTitulo": "A beleza é atemporal, mas precisa *refletir quem você é*",
  "heroSubtitulo": "Remoção de tatuagem e de micropigmentação a laser e tratamentos para a saúde dos fios, com atendimento individual e cuidado em cada detalhe.",
  "heroFoto": "home.png",
  "bioTitulo": "Conheça a Dai",
  "bioTexto": "Sou a Dai Raupp. Transformei a vontade de cuidar de pessoas em profissão: estudei, me especializei e criei um espaço onde cada atendimento une técnica, responsabilidade e carinho. Para mim, profissionalismo é ser transparente desde a avaliação e só indicar o que realmente faz sentido para você.",
  "compromissos": ["Avaliação honesta", "Biossegurança em cada sessão", "Acompanhamento até o resultado"],
  "diferenciais": [
    {"icone": "flash-outline", "titulo": "Laser de alta tecnologia", "texto": "Equipamento com comprimentos de onda 532 nm e 1064 nm, para tratar diferentes pigmentos."},
    {"icone": "heart-outline", "titulo": "Atendimento individual", "texto": "Um espaço reservado e acolhedor, pensado para você se sentir à vontade."},
    {"icone": "person-outline", "titulo": "Plano sob medida", "texto": "Cada pele e cada caso são únicos: o tratamento começa com uma avaliação."}
  ],
  "procedimentosEyebrow": "O que fazemos",
  "procedimentosTitulo": "Procedimentos que *transformam*",
  "procedimentosTexto": "Tratamentos realizados com tecnologia, técnica e um olhar cuidadoso para a sua história.",
  "sobreEyebrow": "Sobre o studio",
  "sobreTitulo": "Grandes histórias podem começar *em casa*",
  "sobreTextos": [
    "Propósito não precisa de grandes estruturas. O Studio Dai Raupp é um espaço reservado e acolhedor, criado para que cada atendimento aconteça com calma, atenção e respeito à sua história.",
    "Aqui, cada procedimento começa com uma conversa: entender o que você quer, avaliar a sua pele e montar o caminho certo até o resultado."
  ],
  "sobreFoto": "studio.jpeg",
  "assinatura": "Dai Raupp",
  "fatoresEyebrow": "Remoção de tatuagem",
  "fatoresTitulo": "7 fatores que *influenciam* no resultado",
  "fatoresTexto": "Cada tatuagem é única. Por isso a avaliação é o primeiro passo do tratamento.",
  "fatoresCta": "Quantas sessões a sua precisa?",
  "resultadoEyebrow": "Resultado real",
  "resultadoTitulo": "Autoestima *inabalável*",
  "resultadoTexto": "Remoção de micropigmentação de sobrancelha: o pigmento azulado deu lugar a um olhar mais leve e natural. Antes em cima, depois embaixo.",
  "resultadoFoto": "sobrancelha.jpeg",
  "ctaEyebrow": "Vamos conversar?",
  "ctaTitulo": "Sua tatuagem ainda conversa com o *seu visual*?",
  "ctaTexto": "Agende uma avaliação e descubra o melhor caminho para o resultado que você quer."
}$j$::jsonb),
('contato', $j${
  "whatsapp": "5551989205206",
  "whatsappExibicao": "(51) 98920-5206",
  "instagramUsuario": "@studio.raupp",
  "instagramUrl": "https://www.instagram.com/studio.raupp/",
  "mensagemPadrao": "Olá, Dai! Vim pelo site e gostaria de agendar uma avaliação.",
  "endereco": "",
  "horario": ""
}$j$::jsonb),
('paginas', $j${
  "rodapeTexto": "Remoção de tatuagem e micropigmentação a laser e regeneração dos fios, com atendimento individual e cuidado em cada detalhe.",
  "procedimentosTitulo": "Tratamentos pensados para *você*",
  "procedimentosTexto": "Tecnologia, técnica e um plano feito sob medida, do primeiro contato ao resultado.",
  "produtosTitulo": "Estamos preparando *algo especial*",
  "produtosTexto": "Em breve você vai encontrar aqui os produtos do studio. Enquanto isso, fale com a gente pelo WhatsApp para saber o que está disponível."
}$j$::jsonb),
('seo', $j${
  "imagem": "compartilhar.jpg",
  "paginas": {
    "home": {
      "titulo": "Studio Dai Raupp | Remoção a laser e regeneração dos fios",
      "descricao": "Remoção de tatuagem e de micropigmentação a laser e tratamentos para queda e regeneração dos fios em Canoas/RS. Agende sua avaliação pelo WhatsApp."
    },
    "procedimentos": {
      "titulo": "Procedimentos a laser e capilares | Studio Dai Raupp",
      "descricao": "Remoção de tatuagem, remoção de micropigmentação de sobrancelhas e regeneração dos fios: veja como funciona, indicações e perguntas frequentes."
    },
    "produtos": {
      "titulo": "Produtos | Studio Dai Raupp",
      "descricao": "Em breve, os produtos do Studio Dai Raupp. Consulte pelo WhatsApp o que está disponível."
    },
    "localizacao": {
      "titulo": "Localização em Canoas/RS | Studio Dai Raupp",
      "descricao": "Veja o endereço do Studio Dai Raupp em Canoas/RS, o mapa e como chegar."
    }
  }
}$j$::jsonb)
on conflict (chave) do nothing;

insert into public.procedimentos (slug, titulo, resumo, descricao, indicacoes, imagem, galeria, mensagem, ordem) values
('remocao-tatuagem', 'Remoção de tatuagem a laser',
 'Clareamento ou remoção completa de tatuagens com laser de alta tecnologia, em sessões planejadas para a sua pele.',
 array['O laser fragmenta o pigmento da tatuagem em partículas minúsculas, que o próprio organismo elimina aos poucos. Por isso o resultado aparece de forma gradual, sessão após sessão.',
       'Seja para apagar de vez ou para clarear e abrir espaço para uma nova arte, o tratamento é planejado a partir da avaliação da sua tatuagem e do seu tipo de pele.'],
 array['Remoção total da tatuagem', 'Clareamento para cobertura (cover up)', 'Tatuagens profissionais ou amadoras', 'Correção de traços e contornos'],
 'remocao.jpeg', array['laser.jpeg', 'fatores.jpeg'],
 'Olá, Dai! Vim pelo site e gostaria de uma avaliação para remoção de tatuagem.', 0),
('remocao-sobrancelha', 'Remoção de micropigmentação de sobrancelhas',
 'Remove ou clareia micropigmentação antiga, desbotada ou que mudou de cor, devolvendo leveza e naturalidade ao olhar.',
 array['Com o tempo, alguns pigmentos ficam acinzentados, azulados ou avermelhados, ou o desenho simplesmente deixa de combinar com o seu rosto.',
       'O laser atua de forma seletiva sobre o pigmento, clareando a área aos poucos. É o caminho ideal para voltar ao natural ou preparar as sobrancelhas para um novo procedimento.'],
 array['Pigmento acinzentado, azulado ou avermelhado', 'Desenho que não combina mais com você', 'Preparo para uma nova micropigmentação', 'Correção de falhas e manchas'],
 'despigmentar.jpeg', array['sobrancelha.jpeg', 'removendo.jpeg'],
 'Olá, Dai! Vim pelo site e gostaria de uma avaliação para remoção de micropigmentação de sobrancelha.', 1),
('regeneracao-fios', 'Regeneração dos fios',
 'Tratamentos para queda, afinamento e alopecia por tração, incluindo protocolos com exossomos.',
 array['Cabelo com aspecto ralo ou fino pode não ser só uma queda "natural". Entender a causa é o primeiro passo para tratar de verdade.',
       'Os protocolos com exossomos estimulam o couro cabeludo e ajudam no fortalecimento e na regeneração dos fios, com um plano montado a partir da sua avaliação.'],
 array['Queda de cabelo', 'Fios finos ou com aspecto ralo', 'Alopecia por tração (coques e penteados presos)', 'Fortalecimento dos fios'],
 'cabelo.jpeg', array['queda.jpeg', 'alopecia.jpeg'],
 'Olá, Dai! Vim pelo site e gostaria de uma avaliação para tratamento capilar.', 2)
on conflict (slug) do nothing;

insert into public.fatores (titulo, texto, ordem)
select * from (values
  ('Cor', 'Algumas cores respondem mais rápido ao laser do que outras.', 0),
  ('Qualidade do pigmento', 'Cada tinta reage de um jeito diferente ao tratamento.', 1),
  ('Tempo da tatuagem', 'Tatuagens mais antigas costumam clarear com mais facilidade.', 2),
  ('Fototipo da pele', 'O tom da pele define os parâmetros mais seguros.', 3),
  ('Tipo da tatuagem', 'Profissional ou amadora: profundidade e densidade mudam tudo.', 4),
  ('Parâmetros do laser', 'Ajustados caso a caso, sessão após sessão.', 5),
  ('Intervalo entre sessões', 'Respeitar o tempo da pele faz parte do resultado.', 6)
) v
where not exists (select 1 from public.fatores);

insert into public.perguntas (pergunta, resposta, ordem)
select * from (values
  ('Preciso fazer uma avaliação antes?', 'Sim. Na avaliação analisamos a área, o tipo de pele e o seu objetivo para montar o plano de tratamento e estimar o número de sessões.', 0),
  ('Quantas sessões são necessárias?', 'Depende de cada caso. Na remoção de tatuagem, fatores como cor, tempo, qualidade do pigmento e fototipo da pele influenciam diretamente no número de sessões.', 1),
  ('Qual o intervalo entre as sessões?', 'O intervalo é definido na avaliação, respeitando o tempo de recuperação da sua pele. Esse cuidado faz parte do resultado.', 2),
  ('O procedimento dói?', 'A sensação varia de pessoa para pessoa e conforme a região. Tudo é conversado antes, para que você se sinta segura durante o atendimento.', 3),
  ('Como faço para agendar?', 'É só chamar no WhatsApp pelo botão do site. A mensagem já vai pronta, é só enviar.', 4)
) v
where not exists (select 1 from public.perguntas);
