# Aula 02 e 03 - Exercícios de modelagem de classes

Exercícios avulsos de modelagem de classe: estado que muda, achar erros de sintaxe, cálculo de regra de negócio e uma lista de objetos.

## Conceitos aplicados

- Classe com construtor e propriedades públicas
- Atributo com valor inicial fora do construtor (`livrosEmprestados = 0`, `disponivel = true`)
- Métodos que alteram estado interno (`pegarLivro`, `devolverLivro`, `emprestar`, `devolver`)
- Método derivado de regra de negócio (`estaAtrasado`, `multa`)
- Lista de objetos e iteração com `for...of`

## Arquivos

- `exercicio1.ts` — classe `Usuario` (`nome`, `matricula`, `livrosEmprestados`) com `apresentar()`, `pegarLivro()` e `devolverLivro()`; junta os exercícios 1 e 2 do enunciado na mesma classe.
- `exercicio3.ts` — arquivo inteiro comentado, sem código ativo.
- `exercicio4.ts` — classe `Emprestimo` (`nomeUsuario`, `tituloLivro`, `diasEmprestado`) com `estaAtrasado()` (mais de 14 dias) e `multa()` (R$2 por dia de atraso); testa com empréstimos de 10 e 20 dias.
- `exercicio5.ts` — classe `Livro` (`titulo`, `autor`, `disponivel`) com `emprestar`/`devolver`/`descricao`; monta uma `estante: Livro[]` com 4 livros e exercita índice, empréstimo e iteração.
- `exercicios.md` — enunciado original dos 5 exercícios propostos para a aula.

## Como rodar

Não há script no `package.json` para isso — usar o comando genérico do `ts-node` (conferir):

```
npx ts-node "src/poo/aula02_03 - aula01/exercicio1.ts"
npx ts-node "src/poo/aula02_03 - aula01/exercicio4.ts"
npx ts-node "src/poo/aula02_03 - aula01/exercicio5.ts"
```

## Notas

- `exercicio2.ts` (arquivo vazio do enunciado anterior) foi removido; o exercício 2 foi absorvido em `exercicio1.ts` (métodos `pegarLivro`/`devolverLivro`).
- `exercicio3.ts` é o exercício "achando o erro" (ver `exercicios.md`), mas a resposta está toda dentro de um comentário de bloco — rodar o arquivo não produz nenhuma saída.
- Esta pasta era `src/aula03` antes da reestruturação; o README anterior descrevia uma classe `Aluno` que não existe mais — o exercício 1 foi reescrito usando `Usuario`.
- Nome da pasta segue a convenção descrita em `src/poo/README.MD` (aula real - aula de referência); aqui a aula de referência é a aula01.
