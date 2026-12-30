import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonIcon } from '@ionic/angular';
import { ConteudoHome } from '../../data/modelos';
import { ICONES_DISPONIVEIS } from '../../data/padrao';
import { Admin } from '../../services/admin';
import { Conteudo } from '../../services/conteudo';
import { ImagemCampo } from '../campos/imagem-campo';
import { emLinhas, emParagrafos, mensagemDeErro, mover } from '../util';

@Component({
  selector: 'app-home-editor',
  imports: [FormsModule, IonIcon, ImagemCampo],
  templateUrl: './home-editor.html',
})
export class HomeEditor {
  private readonly conteudo = inject(Conteudo);
  protected readonly admin = inject(Admin);

  protected readonly icones = ICONES_DISPONIVEIS;
  protected readonly salvando = signal(false);

  protected form: ConteudoHome = structuredClone(this.conteudo.home());
  protected compromissosTexto = this.form.compromissos.join('\n');
  protected sobreTexto = this.form.sobreTextos.join('\n\n');

  protected readonly mover = mover;
  private salvo = this.estado();

  /** Há edições que ainda não foram salvas? */
  alterado(): boolean {
    return this.estado() !== this.salvo;
  }

  private estado(): string {
    return JSON.stringify([this.form, this.compromissosTexto, this.sobreTexto]);
  }

  protected adicionarDiferencial(): void {
    this.form.diferenciais.push({ icone: 'sparkles-outline', titulo: '', texto: '' });
  }

  protected removerDiferencial(indice: number): void {
    if (confirm('Remover este diferencial?')) this.form.diferenciais.splice(indice, 1);
  }

  protected async salvar(): Promise<void> {
    const enviado = this.estado();
    this.salvando.set(true);
    try {
      await this.admin.salvarBloco('home', {
        ...this.form,
        compromissos: emLinhas(this.compromissosTexto),
        sobreTextos: emParagrafos(this.sobreTexto),
        diferenciais: this.form.diferenciais.filter((d) => d.titulo.trim()),
      });
      this.salvo = enviado;
      await this.admin.avisar('Página inicial salva!');
    } catch (e) {
      await this.admin.avisar(mensagemDeErro(e), 'erro');
    } finally {
      this.salvando.set(false);
    }
  }
}
