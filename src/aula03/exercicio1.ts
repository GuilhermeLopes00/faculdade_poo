class Aluno{
    nome: string
    matricula: string

    constructor(nome: string, matricula: string){
        this.nome = nome
        this.matricula = matricula
    }

    apresentar(): string{
        let descricao: string = `${this.nome} (matricula ${this.matricula})`

        return descricao
    }
}

const usuario01: Aluno = new Aluno('Maria', '20260001')
const usuario02: Aluno = new Aluno('João', '20260002')

console.log(usuario01.apresentar())
console.log(usuario02.apresentar())