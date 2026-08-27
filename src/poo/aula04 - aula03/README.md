# Aula 04 - Herança e sobrescrita de método

Modela `Pessoa` e duas especializações, `PessoaFisica` e `PessoaJuridica`, para exercitar herança.

## Conceitos aplicados

- Herança com `extends`
- Atributos `protected` (visíveis nas subclasses, não fora delas)
- Chamada ao construtor da superclasse (`super(nome, telefone)`)
- Sobrescrita de método (`descricao()`) reaproveitando a implementação da superclasse via `super.descricao()`

## Arquivos

- `pessoa.ts` — classe base `Pessoa` (`nome`, `telefone`, `descricao()`); `PessoaFisica` acrescenta `cpf` e `PessoaJuridica` acrescenta `cnpj`, cada uma sobrescrevendo `descricao()` para completar o texto da superclasse; ao final instancia uma de cada.

## Como rodar

Não há script no `package.json` para isso — usar o comando genérico do `ts-node` (conferir):

```
npx ts-node "src/poo/aula04 - aula03/pessoa.ts"
```

## Notas

- O arquivo só instancia `Pessoa`, `PessoaFisica` e `PessoaJuridica` — não há `console.log`, então rodar o comando acima não imprime nada visível.
- Pasta ainda não commitada no git.
- Nome da pasta segue a convenção descrita em `src/poo/README.MD` (aula real - aula de referência); o título da aula de referência ainda não foi preenchido aqui.
