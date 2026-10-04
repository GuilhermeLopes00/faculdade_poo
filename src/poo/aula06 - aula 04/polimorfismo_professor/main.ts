import { Usuario } from './usuario';
import { Aluno } from './aluno';
import { Professor } from './professor';
import { Visitante } from './visitante';

function imprimirRegras(usuarios: Usuario[]): void {
  for (const usuario of usuarios) {
    console.log(`${usuario.nome}: até ${usuario.limiteDeLivros()} livro(s) por ${usuario.prazoEmDias()} dias`);
  }
}

function totalDeLivros(usuarios: Usuario[]): number {
  let total = 0;
  for (const usuario of usuarios) {
    total = total + usuario.limiteDeLivros();
  }
  return total;
}

const usuarios: Usuario[] = [
  new Aluno('Ana'),
  new Professor('Carlos'),
  new Visitante('Bruno'),
];

imprimirRegras(usuarios);
console.log('Livros que podem sair ao mesmo tempo:', totalDeLivros(usuarios));
