# Exercícios — Aula 02 (Encapsulamento)
**Prog. Orientada a Objetos - Prof. Maikon Bueno**

## Antes de começar — criando o projeto

**1. Abrir a pasta no VS Code**

Crie uma pasta `aula02`, abra a pasta no VS Code e abra o terminal.

**2. Instalar, no terminal do VS Code**

```bash
npm init -y
npm install typescript@5 ts-node
npx tsc --init
mkdir src
```

**3. Ajustar o `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "strict": true
  }
}
```

**4. Rodar um arquivo**

```bash
npx ts-node src/exercicio1.ts
```

> O `@5` é obrigatório: o `ts-node` **não funciona** com o TypeScript 7. E sem o `tsconfig.json` ele falha com `Unknown file extension ".ts"`.

---

## Exercício 1 — Conta bancária

No arquivo `src/conta-bancaria.ts`, crie a classe `ContaBancaria` com os atributos **privados** `titular` e `saldo`.

```typescript
export class ContaBancaria { // export: o Exercício 2 vai importar daqui
```

Implemente:

- Um construtor que recebe titular e saldo inicial
- `depositar(valor: number): void` — só soma se o valor for positivo
- `sacar(valor: number): void` — só subtrai se houver saldo suficiente
- `consultarSaldo(): number` — devolve o saldo atual

O saldo **não pode** ser lido nem alterado diretamente de fora.

---

## Exercício 2 — Testando a proteção

No arquivo `src/testa-conta.ts`, importe a classe do exercício anterior:

```typescript
import { ContaBancaria } from './conta-bancaria';
```

E então:

1. Crie uma conta com saldo `100`
2. Deposite `50` → saldo deve ser `150`
3. Tente sacar `500` → saldo deve continuar `150`
4. Tente depositar `-30` → saldo deve continuar `150`
5. Tente `conta.saldo = 1000000` — e comente essa linha depois de ver o erro

> O passo 5 é o mais importante: o objetivo é você **ver a mensagem do TypeScript** com os próprios olhos.

---

## Exercício 3 — Achando o problema

Esta classe está errada. O que ela tem de errado, se tudo já está `private`?

```typescript
class Produto {
  private preco: number;

  constructor(preco: number) { this.preco = preco; }

  getPreco(): number { return this.preco; }
  setPreco(valor: number): void { this.preco = valor; }
}

const p = new Produto(10);
p.setPreco(-500);
```

---

## Exercício 4 — Sozinho

Modele a classe `Usuario` da biblioteca:

- `readonly matricula: string` — definida no construtor, nunca muda
- `private nome: string` — com getter
- `private livrosEmprestados: number` — começa em `0`, ninguém altera de fora
- `pegarLivro(): void` — soma 1, mas só até o limite de 3 livros
- `devolverLivro(): void` — subtrai 1, nunca abaixo de zero
- `podePegarMais(): boolean` — `true` se ainda não chegou ao limite de 3

Teste chamando `pegarLivro()` **cinco** vezes e imprimindo o total.

> O total deve parar em `3`.
