import {ContaBancaria} from './exercicio01'

const conta1: ContaBancaria = new ContaBancaria('Pedro', 100)

conta1.depositar(50)
console.log(conta1)

conta1.sacar(500)
console.log(conta1)

conta1.depositar(-30)
console.log(conta1)

// conta1.saldo = 1000000 // erro

