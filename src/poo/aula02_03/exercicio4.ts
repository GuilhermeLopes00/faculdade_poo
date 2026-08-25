class Emprestimo{
    nomeUsuario: string
    tituloLivro: string
    diasEmprestado: number

    constructor(nomeUsuario: string, tituloLivro: string, diasEmprestado: number){
        this.nomeUsuario = nomeUsuario
        this.tituloLivro = tituloLivro
        this.diasEmprestado = diasEmprestado
    }

    estaAtrasado(): Boolean{
        if(this.diasEmprestado > 14)
            return true
        return false
    }

    multa(): number{
        if(this.estaAtrasado())
            return ((this.diasEmprestado - 14) * 2)
        return 0
    }
}

const emprestimo1: Emprestimo = new Emprestimo('Pedro', 'Pedrinho 123', 10)
const emprestimo2: Emprestimo = new Emprestimo('Giovana', 'Giovana 123', 20)

console.log(emprestimo1.multa())
console.log(emprestimo2.multa())