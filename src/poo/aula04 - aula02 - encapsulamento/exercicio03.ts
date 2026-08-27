// Ache o erro:
export class Produto {
    private preco: number;
    constructor(preco: number) { this.preco = preco; }
    getPreco(): number { return this.preco; }
    setPreco(valor: number): void { this.preco = valor; }
}


const p: Produto = new Produto(10); // tava faltando : Produto
p.setPreco(-500);