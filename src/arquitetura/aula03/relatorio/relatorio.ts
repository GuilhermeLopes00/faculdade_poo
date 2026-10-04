import { Livro } from '../catalogo'

export function titulos(livros: Livro[]): string[] {
    let resultado: string[] = []
    for (const livro of livros) {
        resultado.push(livro.titulo)
    }
    return resultado
}
export function publicadosDepoisDe(livros: Livro[], ano: number): Livro[]{
    let publicados: Livro[] = []
    for (const livro of livros) {
        if(livro.ano > ano)
            publicados.push(livro)
    }
    
    return publicados
}

export function maisAntigo(livros: Livro[]): Livro{
    let livroVelho: Livro = livros[0]
    let menorAno: number = livros[0].ano
    for (const livro of livros) {
        if(livro.ano < menorAno){
            livroVelho = livro
            menorAno = livro.ano
        }
    }

    return livroVelho
}