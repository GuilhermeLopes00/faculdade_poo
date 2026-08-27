class Livro{
    titulo: string
    autor: string
    disponivel: Boolean = true

    constructor(titulo: string, autor:string){
        this.titulo = titulo
        this.autor = autor
    }

    emprestar(): void{
        this.disponivel = false
    }

    devolver(): void{
        this.disponivel = true
    }

    descricao(): string{
        return `${this.titulo}, ${this.autor}`
    }
}

const estante: Livro[] = []

estante.push(new Livro('livro 1', 'autor 1'))
estante.push(new Livro('livro 2', 'autor 2'))
estante.push(new Livro('livro 3', 'autor 3'))
estante.push(new Livro('livro 4', 'autor 4'))

console.log(estante.length)
console.log(estante[2].descricao() + '\n')

estante[1].emprestar()

for (const livro of estante) {
    console.log(livro.descricao())
}
