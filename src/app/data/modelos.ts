export interface Diferencial {
  icone: string;
  titulo: string;
  texto: string;
}

export interface ConteudoHome {
  heroEyebrow: string;
  heroTitulo: string;
  heroSubtitulo: string;
  heroFoto: string;
  bioTitulo: string;
  bioTexto: string;
  compromissos: string[];
  diferenciais: Diferencial[];
  procedimentosEyebrow: string;
  procedimentosTitulo: string;
  procedimentosTexto: string;
  sobreEyebrow: string;
  sobreTitulo: string;
  sobreTextos: string[];
  sobreFoto: string;
  assinatura: string;
  fatoresEyebrow: string;
  fatoresTitulo: string;
  fatoresTexto: string;
  fatoresCta: string;
  resultadoEyebrow: string;
  resultadoTitulo: string;
  resultadoTexto: string;
  resultadoFoto: string;
  ctaEyebrow: string;
  ctaTitulo: string;
  ctaTexto: string;
}

export interface Contato {
  whatsapp: string;
  whatsappExibicao: string;
  instagramUsuario: string;
  instagramUrl: string;
  mensagemPadrao: string;
  endereco: string;
  horario: string;
}

export interface Paginas {
  procedimentosTitulo: string;
  procedimentosTexto: string;
  produtosTitulo: string;
  produtosTexto: string;
  rodapeTexto: string;
}

/** O que aparece no site: a página Produtos e as seções da Home que podem ser escondidas. */
export interface Secoes {
  produtos: boolean;
  diferenciais: boolean;
  procedimentos: boolean;
  sobre: boolean;
  fatores: boolean;
  resultado: boolean;
  cta: boolean;
}

export type PaginaSeo = 'home' | 'procedimentos' | 'produtos' | 'localizacao';

/** Título e descrição no Google e prévia do link nas redes. */
export interface ConteudoSeo {
  imagem: string;
  paginas: Record<PaginaSeo, { titulo: string; descricao: string }>;
}

export interface Procedimento {
  id?: string;
  slug: string;
  titulo: string;
  resumo: string;
  descricao: string[];
  indicacoes: string[];
  imagem: string;
  galeria: string[];
  mensagem: string;
  ordem?: number;
}

/** Campanha promocional, sem preço. Datas no formato AAAA-MM-DD, ambas inclusive. */
export interface Campanha {
  id: string;
  titulo: string;
  texto: string;
  imagem: string;
  selo: string;
  mensagem: string;
  data_inicio: string;
  data_fim: string;
  ativo: boolean;
  /** Ids dos procedimentos ligados. */
  procedimentos: string[];
}

export interface Pergunta {
  id?: string;
  pergunta: string;
  resposta: string;
  ordem?: number;
}

export interface Fator {
  id?: string;
  titulo: string;
  texto: string;
  ordem?: number;
}
