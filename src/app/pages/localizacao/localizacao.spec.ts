import { TestBed } from '@angular/core/testing';
import { Conteudo } from '../../services/conteudo';
import { Localizacao } from './localizacao';

describe('Localizacao', () => {
  it('mostra o endereço padrão e usa o do painel quando preenchido', async () => {
    const fixture = TestBed.createComponent(Localizacao);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Rua Vereador Adão Santos, 1844');

    TestBed.inject(Conteudo).contato.update((c) => ({ ...c, endereco: 'Rua Nova, 10' }));
    await fixture.whenStable();
    expect(el.textContent).toContain('Rua Nova, 10');
    expect(el.querySelector<HTMLAnchorElement>('a.btn')!.href).toContain('Rua%20Nova%2C%2010');
  });
});
