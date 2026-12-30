import { NOME_SITE, SITE_URL, urlCompleta } from '../config';
import { Contato } from '../data/modelos';

const DIAS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const ABREVIACOES = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'];
const DIA = '(seg|ter|qua|qui|sex|sab|dom)[a-z]*(?:-feira)?';
const HORA = '(\\d{1,2})(?:(?:hs?|:)(\\d{2})?(?:hs?)?)?';

/**
 * Lê o horário digitado no painel, uma faixa por linha ("Seg a sex: 9h às 19h").
 * Linhas que não seguem esse formato são ignoradas: melhor omitir do que informar errado ao Google.
 */
export function lerHorarios(texto: string): object[] {
  const formato = new RegExp(`^${DIA}(?:\\s*(a|ate|e|-)\\s*${DIA})?\\s*:?\\s*(?:das\\s*)?${HORA}\\s*(?:as|a|ate|-)\\s*${HORA}\\s*[.;]?$`);
  return texto.split('\n').flatMap((linha) => {
    const limpa = linha.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[–—]/g, '-').toLowerCase().trim();
    const m = formato.exec(limpa);
    if (!m) return [];
    const [, de, ligacao, ate, h1, m1 = '00', h2, m2 = '00'] = m;
    if (+h1 > 23 || +h2 > 23 || +m1 > 59 || +m2 > 59) return [];

    const inicio = ABREVIACOES.indexOf(de);
    const fim = ate ? ABREVIACOES.indexOf(ate) : inicio;
    if (fim < inicio) return [];
    const dias = ligacao === 'e' ? [DIAS[inicio], DIAS[fim]] : DIAS.slice(inicio, fim + 1);
    return [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: dias,
        opens: `${h1.padStart(2, '0')}:${m1}`,
        closes: `${h2.padStart(2, '0')}:${m2}`,
      },
    ];
  });
}

/** Separa "Rua X, 10. Bairro Y, Canoas/RS" em rua, cidade e estado. */
function lerEndereco(texto: string): object {
  const limpo = texto.replace(/\s+/g, ' ').trim();
  const m = /^(.*?)[\s,.-]*[,.-]\s*([^,./-]+?)\s*[/-]\s*([A-Za-z]{2})\.?$/.exec(limpo);
  return {
    '@type': 'PostalAddress',
    streetAddress: m ? m[1] : limpo,
    ...(m && { addressLocality: m[2], addressRegion: m[3].toUpperCase() }),
    addressCountry: 'BR',
  };
}

/** Dados do studio no formato schema.org, para o Google mostrar endereço, telefone e horário. */
export function dadosEstruturados(contato: Contato, endereco: string, descricao: string, imagem: string): object {
  const horarios = lerHorarios(contato.horario);
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${SITE_URL}/#studio`,
    name: NOME_SITE,
    description: descricao,
    url: SITE_URL,
    logo: urlCompleta('logo-studio.png'),
    image: urlCompleta(imagem),
    telephone: `+${contato.whatsapp.replace(/\D/g, '')}`,
    address: lerEndereco(endereco),
    ...(horarios.length && { openingHoursSpecification: horarios }),
    ...(contato.instagramUrl && { sameAs: [contato.instagramUrl] }),
  };
}
