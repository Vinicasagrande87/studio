import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Conteudo } from '../../services/conteudo';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('usa a mensagem de tatuagem mesmo se a ordem dos procedimentos mudar', async () => {
    TestBed.inject(Conteudo).procedimentos.update((lista) => [...lista].reverse());
    await fixture.whenStable();
    const link = fixture.nativeElement.querySelector('.fator-cta a').href;
    expect(decodeURIComponent(link)).toContain('remoção de tatuagem');
  });

  it('esconde só as seções desmarcadas no painel', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const visiveis = () => ['.diferenciais', '.cards', '.sobre', '.fatores', '.resultado-grid', '.cta'].filter((s) => el.querySelector(s));
    expect(visiveis()).toHaveLength(6);
    TestBed.inject(Conteudo).secoes.update((s) => ({ ...s, sobre: false, resultado: false }));
    await fixture.whenStable();
    expect(visiveis()).toEqual(['.diferenciais', '.cards', '.fatores', '.cta']);
    expect(el.querySelector('.hero')).not.toBeNull();
  });

  it('mostra a campanha no topo e só no card do procedimento ligado', async () => {
    const conteudo = TestBed.inject(Conteudo);
    conteudo.procedimentos.update((lista) => lista.map((p, i) => ({ ...p, id: `p${i}` })));
    conteudo.campanhas.set([
      {
        id: 'c',
        titulo: 'Semana do laser',
        texto: '',
        imagem: '',
        selo: '20% OFF',
        mensagem: 'Vi a campanha',
        data_inicio: '2026-01-01',
        data_fim: '2026-01-31',
        ativo: true,
        procedimentos: ['p1'],
      },
    ]);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.campanha h2')?.textContent).toBe('Semana do laser');
    expect(el.querySelector<HTMLAnchorElement>('.campanha a')?.href).toContain(encodeURIComponent('Vi a campanha'));
    const cards = [...el.querySelectorAll('.card')];
    expect(cards.map((card) => card.querySelector('.campanha-selo')?.textContent)).toEqual([undefined, '20% OFF', undefined]);
    expect(cards[1].querySelector<HTMLAnchorElement>('.btn')?.href).toContain(encodeURIComponent('Vi a campanha'));
  });
});
