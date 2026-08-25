## ✍ Exercício 1 — Aquecimento

Crie o arquivo `src/exercicio1.ts`.

Escreva uma classe `Usuario` com:

- atributos `nome` (texto) e `matricula` (texto)
- um `constructor` que receba os dois
- um método `apresentar(): string` que devolva `"Maria (matrícula 2026001)"`

Depois crie **dois** usuários diferentes e imprima a apresentação dos dois.

```bash
npx ts-node src/exercicio1.ts
```

## ✍ Exercício 2 — Estado que muda

Ainda no `Usuario`, acrescente:

- atributo `livrosEmprestados: number`, que **começa em 0**
- método `pegarLivro(): void` — soma 1
- método `devolverLivro(): void` — subtrai 1

Teste: crie um usuário, chame `pegarLivro()` três vezes e `devolverLivro()` uma vez. Imprima o total. Deve dar **2**.

> O `livrosEmprestados` não vem no `constructor` — ele é iniciado direto com `this.livrosEmprestados = 0;`. Nem todo atributo precisa ser parâmetro.

## ✍ Exercício 3 — Achando o erro

Este código **não funciona**. Encontre **todos** os erros:

```typescript
class livro {
  titulo: string;

  constructor(titulo: string) {
    titulo = titulo;
  }

  emprestar(): void {
    disponivel = false;
  }
}

const l = Livro('1984');
l.emprestar;
console.log(l.titulo);
```

Anote todos antes de corrigir — há mais de três.

## ✍ Exercício 4 — Sozinho

Modele uma classe `Emprestimo` com:

- atributos: `nomeUsuario`, `tituloLivro`, `diasEmprestado` (número)
- `constructor` recebendo os três
- método `estaAtrasado(): boolean` — devolve `true` se passar de **14 dias**
- método `multa(): number` — devolve **R$ 2,00 por dia** de atraso, ou `0` se não houver

Teste com um empréstimo de 10 dias e outro de 20 dias.

> O de 20 dias tem 6 dias de atraso → multa de R$ 12,00.

## ✍ Exercício 5 — A estante

**A classe `Livro`**

- `titulo` e `autor` — recebidos no construtor
- `disponivel` — **não** vem no construtor; começa em `true`

Métodos:

- `emprestar(): void` — põe `disponivel` em `false`
- `devolver(): void` — põe `disponivel` em `true`
- `descricao(): string` — devolve `"Dom Casmurro, de Machado de Assis"`

**O programa, fora da classe**

1. crie a lista `const estante: Livro[] = []`
2. acrescente **quatro** livros com `push`
3. imprima quantos livros a estante tem
4. imprima o título do **terceiro**
5. empreste o segundo livro
6. percorra a estante com `for...of`, imprimindo a descrição de cada um

> No passo 4, a contagem começa em zero: o terceiro é `estante[2]`.

---