export class Livro {
    readonly titulo: string
    readonly autor: string

    constructor(titulo: string, autor:string){
        this.titulo = titulo
        this.autor = autor
    }
}

let l: Livro = new Livro('Livro 1', 'Autor 1')

// l.titulo = 'Livro 02' -- não pode

console.log(l)