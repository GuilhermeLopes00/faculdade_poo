import {Autor} from './autor'

export class Livro{
    titulo: string
    ano: number
    autor: Autor
    

    constructor(titulo: string, ano: number, autor: Autor){
        this.titulo = titulo
        this.ano = ano  
        this.autor = autor
        
        autor.adicionarLivro(this)
    }

    descricao(): string{
        let descricao: string = `${this.titulo} (${this.ano}), de ${this.autor.nome}`

        return descricao
    }
}