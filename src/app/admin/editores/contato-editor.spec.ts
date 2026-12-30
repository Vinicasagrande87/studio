import { normalizarInstagram, normalizarWhatsapp } from './contato-editor';

describe('normalizarWhatsapp', () => {
  it('aceita celular com DDD em qualquer formato', () => {
    expect(normalizarWhatsapp('(51) 98920-5206')).toEqual({ numero: '5551989205206', exibicao: '(51) 98920-5206' });
    expect(normalizarWhatsapp('51989205206')).toEqual({ numero: '5551989205206', exibicao: '(51) 98920-5206' });
    expect(normalizarWhatsapp('+55 51 98920 5206')?.numero).toBe('5551989205206');
  });

  it('aceita telefone fixo com 8 dígitos', () => {
    expect(normalizarWhatsapp('51 3333-4444')).toEqual({ numero: '555133334444', exibicao: '(51) 3333-4444' });
  });

  it('recusa número sem DDD', () => {
    expect(normalizarWhatsapp('98920-5206')).toBeNull();
    expect(normalizarWhatsapp('')).toBeNull();
  });
});

describe('normalizarInstagram', () => {
  it('aceita @, nome puro ou link', () => {
    const esperado = { usuario: '@studio.raupp', url: 'https://www.instagram.com/studio.raupp/' };
    expect(normalizarInstagram('@studio.raupp')).toEqual(esperado);
    expect(normalizarInstagram('studio.raupp')).toEqual(esperado);
    expect(normalizarInstagram('https://www.instagram.com/studio.raupp/?hl=pt')).toEqual(esperado);
    expect(normalizarInstagram('www.instagram.com/studio.raupp')).toEqual(esperado);
    expect(normalizarInstagram('instagram.com/studio.raupp/')).toEqual(esperado);
  });

  it('vazio esconde o Instagram', () => {
    expect(normalizarInstagram('  ')).toEqual({ usuario: '', url: '' });
  });
});
