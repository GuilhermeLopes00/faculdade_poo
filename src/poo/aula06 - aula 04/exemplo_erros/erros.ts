export class BibliotecaError extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = 'BibliotecaError';
  }
}

export class LivroIndisponivelError extends BibliotecaError {
  constructor(titulo: string) {
    super(`O livro "${titulo}" já está emprestado`);
    this.name = 'LivroIndisponivelError';
  }
}

export class LimiteExcedidoError extends BibliotecaError {
  constructor(nome: string) {
    super(`${nome} já está com 2 livros`);
    this.name = 'LimiteExcedidoError';
  }
}
