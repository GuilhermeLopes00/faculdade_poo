class Usuario{
    nome: string
    matricula: string
    livrosEmprestados: number = 0

    constructor(nome: string, matricula: string){
        this.nome = nome
        this.matricula = matricula
    }

    apresentar(): string{
        let descricao: string = `${this.nome} (matricula ${this.matricula})`

        return descricao
    }
    // Exercicio2:
    pegarLivro(): void{
        this.livrosEmprestados += 1
    }
    
    devolverLivro(): void{
        this.livrosEmprestados -= 1
    }
    //fim exercicio2
}

const usuario01: Usuario = new Usuario('Maria', '20260001')
const usuario02: Usuario = new Usuario('João', '20260002')

console.log(usuario01.apresentar())
console.log(usuario02.apresentar())

// exercicio 2
const usuario03: Usuario = new Usuario('Roberto', '20260003')

usuario03.pegarLivro()
usuario03.pegarLivro()
usuario03.pegarLivro()

usuario03.devolverLivro()

console.log(usuario03.livrosEmprestados)