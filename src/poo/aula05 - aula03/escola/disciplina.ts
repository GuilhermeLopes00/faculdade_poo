
export class Disciplina {
    private nomeDaDisciplina: string

    constructor(nomeDaDisciplina: string) {
        this.nomeDaDisciplina = nomeDaDisciplina
    }

    public dadosDisciplina(): string{
        return this.nomeDaDisciplina
    }
}