# Aula 01 - Primeiros passos com TypeScript e classes

Introduz tipagem básica do TypeScript e a primeira classe do curso, `Livro`.

## Conceitos aplicados

- Classes, construtor e propriedades públicas
- Métodos de instância (`emprestar`, `devolver`)
- Encapsulamento de estado simples (campo `disponivel`)
- Tipagem estática de variáveis e funções

## Arquivos

- `aula1.ts` — exercícios soltos de tipagem (variáveis `string`/`number`/`boolean` e uma função `saudacao`); não usa classes.
- `livro_class.ts` — define a classe `Livro`, com `autor`, `titulo`, `disponivel` e os métodos `emprestar`/`devolver`.
- `livro.ts` — instancia `Livro` e demonstra o uso da classe via `console.log`.

## Como rodar

Não há script no `package.json` para isso — usar o comando genérico do `ts-node` (conferir):

```
npx ts-node "src/poo/aula01 - aula01/livro.ts"
npx ts-node "src/poo/aula01 - aula01/aula1.ts"
```

## Notas

- `aula1.ts` não exercita POO, é só tipagem básica — parece um aquecimento antes de `livro.ts`.
- Em `livro.ts`, o construtor já recebe `("Pedro", "Teste", true)` e logo em seguida as mesmas propriedades são reatribuídas manualmente (`livro.autor = 'Pedro'` etc.), o que é redundante.
- Nome da pasta segue a convenção descrita em `src/poo/README.MD` (aula real - aula de referência).
