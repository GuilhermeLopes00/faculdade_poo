import { Usuario } from './usuario';

export class Aluno extends Usuario {
  limiteDeLivros(): number {
    return 3;
  }

  prazoEmDias(): number {
    return 7;
  }
}
