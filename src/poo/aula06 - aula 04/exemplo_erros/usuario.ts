import { LimiteExcedidoError } from './erros';

export class Usuario {
  nome: string;
  private quantidade: number;

  constructor(nome: string) {
    this.nome = nome;
    this.quantidade = 0;
  }

  pegarLivro(): void {
    if (this.quantidade === 2) {
      throw new LimiteExcedidoError(this.nome);
    }
    this.quantidade = this.quantidade + 1;
  }
}
