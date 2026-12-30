// Conteúdo padrão: usado enquanto o Supabase carrega ou se ele estiver fora do ar.
// É o mesmo conteúdo de supabase/seed.sql.
import { Campanha, ConteudoHome, ConteudoSeo, Contato, Fator, Paginas, Pergunta, Procedimento, Secoes } from './modelos';

/** Mostrado na página Localização enquanto o endereço não é preenchido no painel. */
export const ENDERECO_PADRAO = 'Rua Vereador Adão Santos, 1844. Bairro São José, Canoas/RS';

export const HOME_PADRAO: ConteudoHome = {
  heroEyebrow: 'Remoção a laser · Regeneração dos fios',
  heroTitulo: 'A beleza é atemporal, mas precisa *refletir quem você é*',
  heroSubtitulo:
    'Remoção de tatuagem e de micropigmentação a laser e tratamentos para a saúde dos fios, com atendimento individual e cuidado em cada detalhe.',
  heroFoto: 'home.png',
  bioTitulo: 'Conheça a Dai',
  bioTexto:
    'Sou a Dai Raupp. Transformei a vontade de cuidar de pessoas em profissão: estudei, me especializei e criei um espaço onde cada atendimento une técnica, responsabilidade e carinho. Para mim, profissionalismo é ser transparente desde a avaliação e só indicar o que realmente faz sentido para você.',
  compromissos: ['Avaliação honesta', 'Biossegurança em cada sessão', 'Acompanhamento até o resultado'],
  diferenciais: [
    {
      icone: 'flash-outline',
      titulo: 'Laser de alta tecnologia',
      texto: 'Equipamento com comprimentos de onda 532 nm e 1064 nm, para tratar diferentes pigmentos.',
    },
    {
      icone: 'heart-outline',
      titulo: 'Atendimento individual',
      texto: 'Um espaço reservado e acolhedor, pensado para você se sentir à vontade.',
    },
    {
      icone: 'person-outline',
      titulo: 'Plano sob medida',
      texto: 'Cada pele e cada caso são únicos: o tratamento começa com uma avaliação.',
    },
  ],
  procedimentosEyebrow: 'O que fazemos',
  procedimentosTitulo: 'Procedimentos que *transformam*',
  procedimentosTexto:
    'Tratamentos realizados com tecnologia, técnica e um olhar cuidadoso para a sua história.',
  sobreEyebrow: 'Sobre o studio',
  sobreTitulo: 'Grandes histórias podem começar *em casa*',
  sobreTextos: [
    'Propósito não precisa de grandes estruturas. O Studio Dai Raupp é um espaço reservado e acolhedor, criado para que cada atendimento aconteça com calma, atenção e respeito à sua história.',
    'Aqui, cada procedimento começa com uma conversa: entender o que você quer, avaliar a sua pele e montar o caminho certo até o resultado.',
  ],
  sobreFoto: 'studio.jpeg',
  assinatura: 'Dai Raupp',
  fatoresEyebrow: 'Remoção de tatuagem',
  fatoresTitulo: '7 fatores que *influenciam* no resultado',
  fatoresTexto: 'Cada tatuagem é única. Por isso a avaliação é o primeiro passo do tratamento.',
  fatoresCta: 'Quantas sessões a sua precisa?',
  resultadoEyebrow: 'Resultado real',
  resultadoTitulo: 'Autoestima *inabalável*',
  resultadoTexto:
    'Remoção de micropigmentação de sobrancelha: o pigmento azulado deu lugar a um olhar mais leve e natural. Antes em cima, depois embaixo.',
  resultadoFoto: 'sobrancelha.jpeg',
  ctaEyebrow: 'Vamos conversar?',
  ctaTitulo: 'Sua tatuagem ainda conversa com o *seu visual*?',
  ctaTexto: 'Agende uma avaliação e descubra o melhor caminho para o resultado que você quer.',
};

export const CONTATO_PADRAO: Contato = {
  whatsapp: '5551989205206',
  whatsappExibicao: '(51) 98920-5206',
  instagramUsuario: '@studio.raupp',
  instagramUrl: 'https://www.instagram.com/studio.raupp/',
  mensagemPadrao: 'Olá, Dai! Vim pelo site e gostaria de agendar uma avaliação.',
  endereco: '',
  horario: '',
};

export const PAGINAS_PADRAO: Paginas = {
  rodapeTexto:
    'Remoção de tatuagem e micropigmentação a laser e regeneração dos fios, com atendimento individual e cuidado em cada detalhe.',
  procedimentosTitulo: 'Tratamentos pensados para *você*',
  procedimentosTexto:
    'Tecnologia, técnica e um plano feito sob medida, do primeiro contato ao resultado.',
  produtosTitulo: 'Estamos preparando *algo especial*',
  produtosTexto:
    'Em breve você vai encontrar aqui os produtos do studio. Enquanto isso, fale com a gente pelo WhatsApp para saber o que está disponível.',
};

/** A página Produtos começa escondida, até ser marcada na aba "Seções" do painel. */
export const SECOES_PADRAO: Secoes = {
  produtos: false,
  diferenciais: true,
  procedimentos: true,
  sobre: true,
  fatores: true,
  resultado: true,
  cta: true,
};

export const SEO_PADRAO: ConteudoSeo = {
  imagem: 'compartilhar.jpg',
  paginas: {
    home: {
      titulo: 'Studio Dai Raupp | Remoção a laser e regeneração dos fios',
      descricao:
        'Remoção de tatuagem e de micropigmentação a laser e tratamentos para queda e regeneração dos fios em Canoas/RS. Agende sua avaliação pelo WhatsApp.',
    },
    procedimentos: {
      titulo: 'Procedimentos a laser e capilares | Studio Dai Raupp',
      descricao:
        'Remoção de tatuagem, remoção de micropigmentação de sobrancelhas e regeneração dos fios: veja como funciona, indicações e perguntas frequentes.',
    },
    produtos: {
      titulo: 'Produtos | Studio Dai Raupp',
      descricao:
        'Em breve, os produtos do Studio Dai Raupp. Consulte pelo WhatsApp o que está disponível.',
    },
    localizacao: {
      titulo: 'Localização em Canoas/RS | Studio Dai Raupp',
      descricao:
        'Veja o endereço do Studio Dai Raupp em Canoas/RS, o mapa e como chegar.',
    },
  },
};

export const PROCEDIMENTOS_PADRAO: Procedimento[] = [
  {
    slug: 'remocao-tatuagem',
    titulo: 'Remoção de tatuagem a laser',
    resumo:
      'Clareamento ou remoção completa de tatuagens com laser de alta tecnologia, em sessões planejadas para a sua pele.',
    descricao: [
      'O laser fragmenta o pigmento da tatuagem em partículas minúsculas, que o próprio organismo elimina aos poucos. Por isso o resultado aparece de forma gradual, sessão após sessão.',
      'Seja para apagar de vez ou para clarear e abrir espaço para uma nova arte, o tratamento é planejado a partir da avaliação da sua tatuagem e do seu tipo de pele.',
    ],
    indicacoes: [
      'Remoção total da tatuagem',
      'Clareamento para cobertura (cover up)',
      'Tatuagens profissionais ou amadoras',
      'Correção de traços e contornos',
    ],
    imagem: 'remocao.jpeg',
    galeria: ['laser.jpeg', 'fatores.jpeg'],
    mensagem: 'Olá, Dai! Vim pelo site e gostaria de uma avaliação para remoção de tatuagem.',
  },
  {
    slug: 'remocao-sobrancelha',
    titulo: 'Remoção de micropigmentação de sobrancelhas',
    resumo:
      'Remove ou clareia micropigmentação antiga, desbotada ou que mudou de cor, devolvendo leveza e naturalidade ao olhar.',
    descricao: [
      'Com o tempo, alguns pigmentos ficam acinzentados, azulados ou avermelhados, ou o desenho simplesmente deixa de combinar com o seu rosto.',
      'O laser atua de forma seletiva sobre o pigmento, clareando a área aos poucos. É o caminho ideal para voltar ao natural ou preparar as sobrancelhas para um novo procedimento.',
    ],
    indicacoes: [
      'Pigmento acinzentado, azulado ou avermelhado',
      'Desenho que não combina mais com você',
      'Preparo para uma nova micropigmentação',
      'Correção de falhas e manchas',
    ],
    imagem: 'despigmentar.jpeg',
    galeria: ['sobrancelha.jpeg', 'removendo.jpeg'],
    mensagem:
      'Olá, Dai! Vim pelo site e gostaria de uma avaliação para remoção de micropigmentação de sobrancelha.',
  },
  {
    slug: 'regeneracao-fios',
    titulo: 'Regeneração dos fios',
    resumo:
      'Tratamentos para queda, afinamento e alopecia por tração, incluindo protocolos com exossomos.',
    descricao: [
      'Cabelo com aspecto ralo ou fino pode não ser só uma queda "natural". Entender a causa é o primeiro passo para tratar de verdade.',
      'Os protocolos com exossomos estimulam o couro cabeludo e ajudam no fortalecimento e na regeneração dos fios, com um plano montado a partir da sua avaliação.',
    ],
    indicacoes: [
      'Queda de cabelo',
      'Fios finos ou com aspecto ralo',
      'Alopecia por tração (coques e penteados presos)',
      'Fortalecimento dos fios',
    ],
    imagem: 'cabelo.jpeg',
    galeria: ['queda.jpeg', 'alopecia.jpeg'],
    mensagem: 'Olá, Dai! Vim pelo site e gostaria de uma avaliação para tratamento capilar.',
  },
];

/** Sem campanhas por padrão: se o banco não responder, é melhor não anunciar uma promoção vencida. */
export const CAMPANHAS_PADRAO: Campanha[] = [];

export const FATORES_PADRAO: Fator[] = [
  { titulo: 'Cor', texto: 'Algumas cores respondem mais rápido ao laser do que outras.' },
  { titulo: 'Qualidade do pigmento', texto: 'Cada tinta reage de um jeito diferente ao tratamento.' },
  { titulo: 'Tempo da tatuagem', texto: 'Tatuagens mais antigas costumam clarear com mais facilidade.' },
  { titulo: 'Fototipo da pele', texto: 'O tom da pele define os parâmetros mais seguros.' },
  { titulo: 'Tipo da tatuagem', texto: 'Profissional ou amadora: profundidade e densidade mudam tudo.' },
  { titulo: 'Parâmetros do laser', texto: 'Ajustados caso a caso, sessão após sessão.' },
  { titulo: 'Intervalo entre sessões', texto: 'Respeitar o tempo da pele faz parte do resultado.' },
];

export const PERGUNTAS_PADRAO: Pergunta[] = [
  {
    pergunta: 'Preciso fazer uma avaliação antes?',
    resposta:
      'Sim. Na avaliação analisamos a área, o tipo de pele e o seu objetivo para montar o plano de tratamento e estimar o número de sessões.',
  },
  {
    pergunta: 'Quantas sessões são necessárias?',
    resposta:
      'Depende de cada caso. Na remoção de tatuagem, fatores como cor, tempo, qualidade do pigmento e fototipo da pele influenciam diretamente no número de sessões.',
  },
  {
    pergunta: 'Qual o intervalo entre as sessões?',
    resposta:
      'O intervalo é definido na avaliação, respeitando o tempo de recuperação da sua pele. Esse cuidado faz parte do resultado.',
  },
  {
    pergunta: 'O procedimento dói?',
    resposta:
      'A sensação varia de pessoa para pessoa e conforme a região. Tudo é conversado antes, para que você se sinta segura durante o atendimento.',
  },
  {
    pergunta: 'Como faço para agendar?',
    resposta: 'É só chamar no WhatsApp pelo botão do site. A mensagem já vai pronta, é só enviar.',
  },
];

/** Ícones que a Dai pode escolher para os diferenciais. */
export const ICONES_DISPONIVEIS = [
  { nome: 'flash-outline', rotulo: 'Raio (tecnologia)' },
  { nome: 'heart-outline', rotulo: 'Coração (cuidado)' },
  { nome: 'person-outline', rotulo: 'Pessoa (atendimento)' },
  { nome: 'sparkles-outline', rotulo: 'Brilho (beleza)' },
  { nome: 'shield-checkmark-outline', rotulo: 'Escudo (segurança)' },
  { nome: 'star-outline', rotulo: 'Estrela (qualidade)' },
  { nome: 'leaf-outline', rotulo: 'Folha (natural)' },
  { nome: 'time-outline', rotulo: 'Relógio (tempo)' },
];
