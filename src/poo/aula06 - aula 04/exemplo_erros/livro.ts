import { LivroIndisponivelError } from './erros';
import { Usuario } from './usuario';

export class Livro {
  titulo: string;
  private emprestado: boolean;

  constructor(titulo: string) {
    this.titulo = titulo;
    this.emprestado = false;
  }

  emprestar(usuario: Usuario): void {
    if (this.emprestado) {
      throw new LivroIndisponivelError(this.titulo);
    }
    usuario.pegarLivro();
    this.emprestado = true;
    console.log(`${this.titulo} emprestado para ${usuario.nome}`);
  }
}
