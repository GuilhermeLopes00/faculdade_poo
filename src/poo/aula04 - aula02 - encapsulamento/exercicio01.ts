export class ContaBancaria {
    // private titular: string
    // private saldo: number

    constructor(private titular: string, private saldo: number) {
        // this.titular = titular
        // this.saldo = saldo
    }

    // Obs: Esses comentarios são outras maneiras de fazer o "private titular"
    //      no typescript, iniciar direto no construtor

    depositar(valor: number): void {
        if(valor <= 0)
            return
        this.saldo += valor
    }

    sacar(valor: number): void {
        if(this.saldo < valor)
            return
        this.saldo -= valor
    }

    consultarSaldo(): number{
        return this.saldo
    }
}