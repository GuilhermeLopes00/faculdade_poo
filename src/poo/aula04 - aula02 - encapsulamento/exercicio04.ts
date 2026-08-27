export class Usuario {
    readonly matricula: string
    private _nome: string
    private livrosEmprestados: number = 0
    
    constructor(matricula: string, nome: string) {
        this.matricula = matricula
        this._nome = nome
    }

    get nome(): string{
        return this._nome
    }

    pegarLivro(): void {
        if(this.livrosEmprestados >= 3)
            return
        this.livrosEmprestados += 1
    }

    devolverLivro(): void {
        if(this.livrosEmprestados === 0)
            return
        this.livrosEmprestados -= 1
    }

    podePegarMais(): Boolean {
        if(this.livrosEmprestados < 3)
            return true
        return false
    }

    consultarLivros(): number {
        return this.livrosEmprestados
    }
}


const usu1: Usuario = new Usuario('20260001', 'Pedro')

for(let i = 0; i < 5; i++){
    console.log(usu1.podePegarMais())
    usu1.pegarLivro()
}

console.log(usu1.consultarLivros())