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
});
