# Aula 01 - Associação entre classes e relatórios

Modela uma mini-biblioteca com `Autor` e `Livro` associados entre si, e funções de relatório sobre o acervo.

## Conceitos aplicados

- Associação bidirecional entre objetos (`Livro` referencia `Autor`, `Autor` mantém lista de `Livro`)
- Encapsulamento de coleção (`Autor.livros` só é alterada via `adicionarLivro`)
- Separação de responsabilidades: lógica de relatório fora das classes de domínio
- Métodos derivados de estado (`descricao`, `quantidadeDeLivro`)

## Arquivos

- `autor.ts` — classe `Autor`, guarda nome e a lista de livros que escreveu.
- `livro.ts` — classe `Livro`; ao ser construído, registra a si mesmo no autor (`autor.adicionarLivro(this)`).
- `relatorio.ts` — funções livres sobre arrays de `Livro`: `titulos`, `publicadosDepoisDe`, `maisAntigo`.
- `main.ts` — monta uma biblioteca de exemplo (Machado de Assis, Orwell) e exercita descrições e relatórios via `console.log`.

## Como rodar

Não há script no `package.json` para isso — usar o comando genérico do `ts-node` (conferir):

```
npx ts-node src/arquitetura/aula01/main.ts
```

## Notas

- Esta pasta era `src/aula02` antes da reestruturação; o conteúdo não mudou, só o caminho.
- A associação `Livro -> Autor` é feita no construtor de `Livro`, não no de `Autor`: criar um `Livro` tem o efeito colateral de alterar o `Autor` passado.
- `main.ts` tem uma linha comentada (`// const livro = new Livro(...)`) com assinatura antiga de `Livro`, sobrando de uma versão anterior do construtor.
