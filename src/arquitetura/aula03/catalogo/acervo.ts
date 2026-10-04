import {Livro} from '../catalogo'

export class Acervo{

    protected livros: Livro[]

    constructor(){
        this.livros = []
    }

    buscarPorCodigo(codigo: string): Livro | undefined {
        for (const livro of this.livros){
            if(livro.codigo === codigo){
                return livro
            }
        }
        return undefined
    }

    adicionar(livro: Livro): void{
        if(this.buscarPorCodigo(livro.codigo) !== undefined){
            throw new Error(`Já existe um livro com o código ${livro.codigo}`)
        }
        this.livros.push(livro)
    }

    remover(codigo: string): void{
        const restantes: Livro[] = []

        for(const livro of this.livros){
            if(livro.codigo !== codigo){
                restantes.push(livro)
            }
        }
        if(restantes.length === this.livros.length){
            console.log(`Não foi encontrado livro com o código ${codigo}`)
        }else{
            console.log(`Livro removido`)
        }
        this.livros = restantes
    }

    listar(): Livro[] {
        return [...this.livros]
    }

    total(): number {
        return this.livros.length
    }
}