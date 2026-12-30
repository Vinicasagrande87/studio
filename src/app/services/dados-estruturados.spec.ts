import { CONTATO_PADRAO, ENDERECO_PADRAO } from '../data/padrao';
import { dadosEstruturados, lerHorarios } from './dados-estruturados';

describe('lerHorarios', () => {
  it('entende o formato sugerido no painel', () => {
    expect(lerHorarios('Seg a sex: 9h às 19h\nSáb: 9h às 13h30')).toEqual([
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '09:00', closes: '13:30' },
    ]);
  });

  it('aceita dias por extenso e horário com dois pontos', () => {
    expect(lerHorarios('Segunda-feira à sexta-feira das 08:30 às 18:00')).toMatchObject([
      { opens: '08:30', closes: '18:00' },
    ]);
  });

  it('ignora o que não entende em vez de adivinhar', () => {
    expect(lerHorarios('Atendimento com hora marcada\nSeg a sex: 9h às 12h e 14h às 19h')).toEqual([]);
  });
});

describe('dadosEstruturados', () => {
  it('separa rua, cidade e estado e omite o que está vazio', () => {
    const dados = dadosEstruturados({ ...CONTATO_PADRAO, instagramUrl: '' }, ENDERECO_PADRAO, 'd', 'foto.jpg');
    expect(dados).toMatchObject({
      '@type': 'BeautySalon',
      telephone: '+5551989205206',
      address: {
        streetAddress: 'Rua Vereador Adão Santos, 1844. Bairro São José',
        addressLocality: 'Canoas',
        addressRegion: 'RS',
      },
    });
    expect(dados).not.toHaveProperty('openingHoursSpecification');
    expect(dados).not.toHaveProperty('sameAs');
  });
});
