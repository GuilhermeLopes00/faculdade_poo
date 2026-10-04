import { Pessoa } from './pessoa'

export class Professor extends Pessoa {

    constructor(
        cpf: string, 
        idade: number, 
        nome: string, 
        telefone: string, 
        private curso: string, 
        private titulacao: string
    ) {
        super(cpf, idade, nome, telefone)
        this.curso = curso
        this.titulacao = titulacao
      }
    
    public dadosProfessor(): string {
        let relatorio: string = `${this.nome} (${this.titulacao})`
        return relatorio
    }

}