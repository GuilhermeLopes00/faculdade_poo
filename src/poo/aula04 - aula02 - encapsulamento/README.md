# Aula 04 - Encapsulamento

Exemplos e exercícios sobre `private`, `readonly` e getters/setters para proteger o estado interno de uma classe.

## Conceitos aplicados

- Atributos privados (`private`) e leitura/escrita apenas via métodos
- Propriedades de acesso (`get`/`set`) com validação no `set`
- Atributos somente leitura (`readonly`)
- Parâmetros de construtor como forma abreviada de declarar atributo privado (`constructor(private titular: string, ...)`)
- Encapsulamento como proteção de invariante (não só esconder o campo, mas também validar o que entra)

## Arquivos

- `exemplo01.ts` — classe `Pessoa`; `cpf` é `private` e só pode ser lido/escrito via `getCpf`/`setCpf`, que normaliza o valor (remove pontuação).
- `exemplo02.ts` — classe `Usuario`; `_email` é `private`, exposto por um par `get email`/`set email` — o `set` rejeita valores sem `@` (não atribui nada, sem avisar).
- `exemplo03.ts` — classe `Livro` com `titulo`/`autor` `readonly`, definidos só no construtor; demonstra que reatribuir depois é erro de compilação.
- `exercicio01.ts` — classe `ContaBancaria`; `titular` e `saldo` são declarados direto nos parâmetros do construtor (`private titular`, `private saldo`); `depositar`/`sacar` validam valor antes de alterar o saldo.
- `exercicio02.ts` — importa `ContaBancaria` de `exercicio01.ts` e exercita depósito válido, saque acima do saldo e depósito negativo, imprimindo o objeto após cada operação.
- `exercicio03.ts` — classe `Produto` do exercício "ache o erro"; resposta anotada em comentário aponta só a falta de anotação de tipo (`: Produto`).
- `exercicio04.ts` — classe `Usuario` da biblioteca; `matricula` é `readonly`, `_nome` é `private` com getter, `livrosEmprestados` é `private` com limite de 3 em `pegarLivro`; roda um loop de 5 chamadas a `pegarLivro()` e imprime o total.
- `aula02-exercicios.md` — enunciado original dos 4 exercícios (chamado "Aula 02" no material do professor, aqui é a aula 04 do curso).

## Como rodar

Não há script no `package.json` para isso — usar o comando genérico do `ts-node` (conferir):

```
npx ts-node "src/poo/aula04 - aula02 - encapsulamento/exemplo02.ts"
npx ts-node "src/poo/aula04 - aula02 - encapsulamento/exercicio02.ts"
npx ts-node "src/poo/aula04 - aula02 - encapsulamento/exercicio04.ts"
```

## Notas

- `exemplo02.ts`: `u.email = 'Teste'` é rejeitado pelo `set` (não tem `@`), então `_email` continua `''`. `console.log(u.email)` imprime string vazia e `test` vira `'02'` — comportamento correto do encapsulamento, mas fácil de ler como bug se não souber da validação.
- `exercicio03.ts` não corrige o problema real do enunciado. O enunciado pergunta o que está errado em `Produto` mesmo com tudo `private`; a resposta esperada é que `setPreco` não valida o valor (aceita `-500`). O comentário no arquivo (`// tava faltando : Produto`) trata como se fosse um erro de tipagem, mas isso não é a causa do problema, então o preço negativo continua passando sem checagem.
- `exercicio04.ts` tem um bug em `devolverLivro()`: a condição usa atribuição em vez de comparação (`if(this.livrosEmprestados = 0)`). Isso zera `livrosEmprestados` como efeito colateral toda vez que o método é chamado, e como `0` é falso o `return` não executa — a linha seguinte ainda desconta 1, deixando o contador em `-1`. O método não é chamado no código de teste atual, então o bug não aparece na saída.
- Pasta ainda não commitada no git.
- Nome da pasta segue a convenção descrita em `src/poo/README.MD` (aula real - aula de referência - título), tirado do cabeçalho de `aula02-exercicios.md`.
