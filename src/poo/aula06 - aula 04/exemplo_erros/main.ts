import { BibliotecaError, LivroIndisponivelError, LimiteExcedidoError } from './erros';
import { Livro } from './livro';
import { Usuario } from './usuario';

function tentarEmprestar(livro: Livro, usuario: Usuario): void {
  try {
    livro.emprestar(usuario);
  } catch (erro) {
    if (erro instanceof LivroIndisponivelError) {
      console.log(`${erro.message}. Entre na fila de espera.`);
    } else if (erro instanceof LimiteExcedidoError) {
      console.log(`${erro.message}. Devolva um livro antes.`);
    } else {
      console.log('Erro inesperado');
    }
  }
}

const ana = new Usuario('Ana');
const bruno = new Usuario('Bruno');

const domCasmurro = new Livro('Dom Casmurro');
const livro1984 = new Livro('1984');
const cortico = new Livro('O Cortiço');

console.log('--- Empréstimos ---');
tentarEmprestar(domCasmurro, ana);
tentarEmprestar(domCasmurro, bruno);
tentarEmprestar(livro1984, ana);
tentarEmprestar(cortico, ana);

console.log('--- instanceof segue a herança ---');
const erro = new LimiteExcedidoError('Ana');
console.log('é LimiteExcedidoError?   ', erro instanceof LimiteExcedidoError);
console.log('é BibliotecaError?       ', erro instanceof BibliotecaError);
console.log('é Error?                 ', erro instanceof Error);
console.log('é LivroIndisponivelError?', erro instanceof LivroIndisponivelError);
