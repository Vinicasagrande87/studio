/** Uma linha = um item (linhas em branco são ignoradas). */
export function emLinhas(texto: string): string[] {
  return texto
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

/** Uma linha em branco separa os parágrafos. */
export function emParagrafos(texto: string): string[] {
  return texto
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Move um item da lista para cima (-1) ou para baixo (+1). */
export function mover<T>(lista: T[], indice: number, direcao: -1 | 1): void {
  const destino = indice + direcao;
  if (destino < 0 || destino >= lista.length) return;
  [lista[indice], lista[destino]] = [lista[destino], lista[indice]];
}

export function mensagemDeErro(erro: unknown): string {
  return erro instanceof Error ? erro.message : 'Algo deu errado. Tente novamente.';
}
