export class Pessoa {
    protected cpf: string
    protected idade: number
    protected nome: string
    protected telefone: string

    constructor(cpf: string, idade: number, nome: string, telefone: string) {
        this.cpf = cpf
        this.idade = idade
        this.nome = nome
        this.telefone = telefone
    }
}