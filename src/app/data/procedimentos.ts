export interface Procedimento {
  slug: string;
  titulo: string;
  resumo: string;
  descricao: string[];
  indicacoes: string[];
  imagem: string;
  galeria: string[];
  mensagem: string;
}

export const PROCEDIMENTOS: Procedimento[] = [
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

export const FATORES_REMOCAO = [
  { titulo: 'Cor', texto: 'Algumas cores respondem mais rápido ao laser do que outras.' },
  { titulo: 'Qualidade do pigmento', texto: 'Cada tinta reage de um jeito diferente ao tratamento.' },
  { titulo: 'Tempo da tatuagem', texto: 'Tatuagens mais antigas costumam clarear com mais facilidade.' },
  { titulo: 'Fototipo da pele', texto: 'O tom da pele define os parâmetros mais seguros.' },
  { titulo: 'Tipo da tatuagem', texto: 'Profissional ou amadora: profundidade e densidade mudam tudo.' },
  { titulo: 'Parâmetros do laser', texto: 'Ajustados caso a caso, sessão após sessão.' },
  { titulo: 'Intervalo entre sessões', texto: 'Respeitar o tempo da pele faz parte do resultado.' },
];

export const PERGUNTAS_FREQUENTES = [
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
    resposta:
      'É só chamar no WhatsApp pelo botão do site. A mensagem já vai pronta, é só enviar.',
  },
];
