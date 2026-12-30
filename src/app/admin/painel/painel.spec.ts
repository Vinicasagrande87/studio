import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Conteudo } from '../../services/conteudo';
import { Painel } from './painel';

describe('Painel', () => {
  async function abrir(leituraOk: boolean) {
    TestBed.configureTestingModule({ imports: [Painel], providers: [provideRouter([])] });
    const carregar = vi.spyOn(TestBed.inject(Conteudo), 'carregar').mockResolvedValue(leituraOk);
    const fixture = TestBed.createComponent(Painel);
    await fixture.whenStable();
    return { fixture, carregar, el: fixture.nativeElement as HTMLElement };
  }

  afterEach(() => vi.restoreAllMocks());

  it('bloqueia a edição quando o banco não responde e libera ao tentar de novo', async () => {
    const { fixture, carregar, el } = await abrir(false);
    expect(el.querySelector('app-home-editor')).toBeNull();

    carregar.mockResolvedValue(true);
    el.querySelector<HTMLButtonElement>('.admin-cartao button')!.click();
    await fixture.whenStable();
    expect(el.querySelector('app-home-editor')).not.toBeNull();
  });

  it('só pergunta ao sair quando há edições não salvas', async () => {
    const { fixture, el } = await abrir(true);
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    expect(fixture.componentInstance.podeSair()).toBe(true);
    expect(confirmar).not.toHaveBeenCalled();

    const campo = el.querySelector<HTMLTextAreaElement>('app-home-editor textarea')!;
    campo.value = 'Outro título';
    campo.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.podeSair()).toBe(false);
  });
});
