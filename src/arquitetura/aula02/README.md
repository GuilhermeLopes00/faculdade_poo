# Aula 02 - Acervo com validação de código único

Estende a mini-biblioteca da aula 01 com uma classe `Acervo` que guarda os livros e valida código duplicado.

## Conceitos aplicados

- Encapsulamento com atributo privado (`Acervo.livros` é `private`)
- Validação de invariante de negócio (recusa código duplicado lançando `Error`)
- Tratamento de exceção (`try/catch` em `main.ts`)
- Retorno protegido de coleção interna (`listar()` devolve cópia via `[...this.livros]`)

## Arquivos

- `autor.ts` — classe `Autor`, igual à da aula 01 (nome + lista de livros escritos).
- `livro.ts` — classe `Livro`, agora com atributo `codigo` além de título/ano/autor; segue se registrando no autor via construtor.
- `relatorio.ts` — mesmas funções de relatório da aula 01 (`titulos`, `publicadosDepoisDe`, `maisAntigo`), sem alteração.
- `acervo.ts` — classe `Acervo`; encapsula um array privado de `Livro` e oferece `buscarPorCodigo`, `adicionar` (rejeita código repetido), `remover`, `listar` e `total`.
- `main.ts` — monta autores e livros, busca por código, tenta adicionar um código duplicado (capturando o erro) e lista o acervo.

## Como rodar

Não há script no `package.json` para isso — usar o comando genérico do `ts-node` (conferir):

```
npx ts-node src/arquitetura/aula02/main.ts
```

## Notas

- Bug em `acervo.ts`, método `remover`: a condição usa atribuição em vez de comparação (`if(restantes.length = this.livros.length)`). Isso sempre entra no ramo "não encontrado" e ainda sobrescreve `restantes.length` com o tamanho antigo, corrompendo o array quando um livro é de fato removido. `main.ts` não chama `remover`, então o bug não aparece rodando o exemplo atual.
