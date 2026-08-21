import {Livro} from './livro'
import {Autor} from './autor'
import {titulos, publicadosDepoisDe, maisAntigo} from './relatorio'

// const livro = new Livro('Dom Casmurro', 'Machado de Assis')

const machado = new Autor('Machado de assis')
const orwell = new Autor('George Orwell')

const biblioteca: Livro[] = []
biblioteca.push(new Livro('Dom Casmurro', 1899, machado));
biblioteca.push(new Livro('Memórias Póstumas de Brás Cubas', 1881, machado));
biblioteca.push(new Livro('1984', 1949, orwell));
biblioteca.push(new Livro('A Revolução dos Bichos', 1945, orwell))


console.log('--- Descrição de cada livro ---')
for (const livro of biblioteca) {
    console.log(livro.descricao())
}

console.log('\n--- Livros de cada autor ---')

console.log(`${machado.nome} escreveu ${machado.quantidadeDeLivro()} livro(s): `)
console.log(`- ${titulos(machado.livros)}`)


console.log(`${orwell.nome} escreveu ${orwell.quantidadeDeLivro()} livro(s): `)
console.log(`- ${titulos(orwell.livros)}`)


console.log('\n--- Relatórios ---')

console.log(`Publicados depois de 1900: ${publicadosDepoisDe(biblioteca, 1900)}`)
console.log(`Mais antigo: ${maisAntigo(biblioteca).descricao()}`)