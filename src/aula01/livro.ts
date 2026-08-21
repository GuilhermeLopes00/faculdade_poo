import {Livro} from './livro_class'

let livro = new Livro("Pedro", "Teste", true)
livro.autor = 'Pedro'
livro.titulo = 'teste'
livro.disponivel = true

livro.emprestar()

console.log(livro)