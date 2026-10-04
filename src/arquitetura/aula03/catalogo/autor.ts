import { Livro } from '../catalogo'

export class Autor{
    nome: string
    livros: Livro[]

    constructor(nome: string){
        this.nome = nome
        this.livros = []
    }

    adicionarLivro(livro: Livro): void {
        this.livros.push(livro)
    }

    quantidadeDeLivro(): number {        
        return this.livros.length
    }

}