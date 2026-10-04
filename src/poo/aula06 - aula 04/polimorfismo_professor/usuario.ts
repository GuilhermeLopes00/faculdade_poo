export abstract class Usuario {
  nome: string;

  constructor(nome: string) {
    this.nome = nome;
  }

  abstract limiteDeLivros(): number;
  abstract prazoEmDias(): number;
}
