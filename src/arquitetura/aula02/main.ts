import {Livro} from './livro'
import {Autor} from './autor'
import {titulos, publicadosDepoisDe, maisAntigo} from './relatorio'
import {Acervo} from './acervo'

const machado = new Autor('Machado de assis')
const orwell = new Autor('George Orwell')

const acervo: Acervo = new Acervo()
acervo.adicionar(new Livro('L001', 'Dom Casmurro', 1899, machado))
acervo.adicionar(new Livro('L003', '1984', 1949, orwell))

const encontrado = acervo.buscarPorCodigo('L003')
if(encontrado !== undefined)
    console.log(`Achei: ${encontrado.descricao()}`)
try{
    acervo.adicionar(new Livro('L001', 'Dom Casmurro (outra edição)', 1899, machado))
}catch(erro){
    if(erro instanceof Error)
        console.log(`Recusado: ${erro.message}`)
}

const livros: Livro[] = acervo.listar()

for(const livro of livros){
    console.log(livro.descricao())
}
