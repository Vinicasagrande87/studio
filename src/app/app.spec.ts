import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { Conteudo } from './services/conteudo';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the studio name', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.marca')?.textContent).toContain('Studio Dai Raupp');
  });

  it('mostra no rodapé o texto editado no painel', async () => {
    const fixture = TestBed.createComponent(App);
    TestBed.inject(Conteudo).paginas.update((p) => ({ ...p, rodapeTexto: 'Texto novo' }));
    await fixture.whenStable();
    const rodape = (fixture.nativeElement as HTMLElement).querySelector('.rodape-marca p');
    expect(rodape?.textContent).toBe('Texto novo');
  });
});
