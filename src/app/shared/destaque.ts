import { Pipe, PipeTransform } from '@angular/core';

/**
 * Transforma *texto entre asteriscos* em itálico de destaque (<em>).
 * O restante do texto é escapado, então nenhum HTML digitado no admin é executado.
 */
@Pipe({ name: 'destaque' })
export class Destaque implements PipeTransform {
  transform(texto: string | null | undefined): string {
    const seguro = (texto ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
    return seguro.replace(/\*(.+?)\*/g, '<em>$1</em>');
  }
}
