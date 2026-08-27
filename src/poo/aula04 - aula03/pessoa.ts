export class Pessoa {
    protected nome: string
    protected telefone: string

    constructor(nome: string, telefone: string){
        this.nome = nome
        this.telefone = telefone
    }

    descricao(): string {
        return this.nome + ' | ' + this.telefone
    }
}

export class PessoaFisica extends Pessoa {
    private cpf: string
    
    constructor(nome: string, telefone: string, cpf: string) {
        super(nome, telefone)
        this.cpf = cpf
    }

    descricao(): string {
        return super.descricao() + ' ' + this.cpf
    }
}

export class PessoaJuridica extends Pessoa {
    private cnpj: string

    constructor(nome: string, telefone: string, cnpj: string) {
        super(nome, telefone)
        this.cnpj = cnpj
    }

    descricao(): string {
        return super.descricao() + ' ' + this.cnpj
    }
}

let p = new Pessoa('abc', 'abc')
let pf = new PessoaFisica('abcd', 'abcd', '000')
let pj = new PessoaJuridica('abcde', 'abcde', '0000')