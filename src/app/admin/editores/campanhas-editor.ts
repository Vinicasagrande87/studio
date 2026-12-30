import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonIcon } from '@ionic/angular';
import { Campanha } from '../../data/modelos';
import { Admin } from '../../services/admin';
import { Conteudo, hojeEmBrasilia } from '../../services/conteudo';
import { ImagemCampo } from '../campos/imagem-campo';
import { mensagemDeErro, mover } from '../util';

@Component({
  selector: 'app-campanhas-editor',
  imports: [FormsModule, IonIcon, ImagemCampo],
  templateUrl: './campanhas-editor.html',
  styleUrl: './campanhas-editor.css',
})
export class CampanhasEditor {
  private readonly conteudo = inject(Conteudo);
  protected readonly admin = inject(Admin);

  protected readonly estado = signal<'carregando' | 'pronto' | 'erro'>('carregando');
  protected readonly salvando = signal(false);
  protected itens: Campanha[] = [];
  private originais: Campanha[] = [];

  /** Só dá para ligar a procedimentos que já foram salvos. */
  protected readonly procedimentos = computed(() =>
    this.conteudo.procedimentos().flatMap((p) => (p.id ? [{ id: p.id, titulo: p.titulo }] : [])),
  );

  protected readonly mover = mover;

  constructor() {
    void this.carregar();
  }

  /** Há edições que ainda não foram salvas? */
  alterado(): boolean {
    return JSON.stringify(this.itens) !== JSON.stringify(this.originais);
  }

  /** O site só recebe as campanhas no ar; aqui aparecem também as agendadas, encerradas e pausadas. */
  protected async carregar(): Promise<void> {
    this.estado.set('carregando');
    try {
      this.marcarSalvo(await this.admin.listarCampanhas());
      this.estado.set('pronto');
    } catch {
      this.estado.set('erro');
    }
  }

  private marcarSalvo(campanhas: Campanha[]): void {
    this.itens = campanhas;
    this.originais = structuredClone(campanhas);
  }

  protected situacao(c: Campanha): { texto: string; classe: string } {
    if (!c.ativo) return { texto: 'Pausada', classe: '' };
    if (!c.data_inicio || !c.data_fim) return { texto: 'Sem período', classe: '' };
    const hoje = hojeEmBrasilia();
    if (c.data_fim < hoje) return { texto: 'Encerrada', classe: '' };
    if (c.data_inicio > hoje) return { texto: 'Agendada', classe: 'agendada' };
    return { texto: 'No ar', classe: 'no-ar' };
  }

  protected adicionar(): void {
    this.itens.push({
      id: crypto.randomUUID(),
      titulo: '',
      texto: '',
      imagem: '',
      selo: '',
      mensagem: '',
      data_inicio: hojeEmBrasilia(),
      data_fim: '',
      ativo: true,
      procedimentos: [],
    });
  }

  protected remover(indice: number): void {
    const nome = this.itens[indice].titulo || 'esta campanha';
    if (confirm(`Excluir "${nome}"?`)) this.itens.splice(indice, 1);
  }

  protected alternarProcedimento(c: Campanha, id: string): void {
    c.procedimentos = c.procedimentos.includes(id)
      ? c.procedimentos.filter((p) => p !== id)
      : [...c.procedimentos, id];
  }

  private validar(): string {
    for (const c of this.itens) {
      if (!c.titulo.trim()) return 'Toda campanha precisa de um título.';
      if (!c.data_inicio || !c.data_fim) return `Escolha o início e o fim da campanha "${c.titulo}".`;
      if (c.data_fim < c.data_inicio) return `Em "${c.titulo}", o fim está antes do início.`;
    }
    return '';
  }

  protected async salvar(): Promise<void> {
    const problema = this.validar();
    if (problema) {
      await this.admin.avisar(problema, 'erro');
      return;
    }

    const existentes = new Set(this.procedimentos().map((p) => p.id));
    const campanhas = this.itens.map((c) => ({
      ...c,
      titulo: c.titulo.trim(),
      texto: c.texto.trim(),
      selo: c.selo.trim(),
      mensagem: c.mensagem.trim(),
      // Um procedimento pode ter sido excluído na outra aba
      procedimentos: c.procedimentos.filter((id) => existentes.has(id)),
    }));

    this.salvando.set(true);
    try {
      await this.admin.salvarCampanhas(campanhas, this.originais);
      this.marcarSalvo(campanhas);
      await this.admin.avisar('Campanhas salvas!');
    } catch (e) {
      await this.admin.avisar(mensagemDeErro(e), 'erro');
    } finally {
      this.salvando.set(false);
    }
  }
}
