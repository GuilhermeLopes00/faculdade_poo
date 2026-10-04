import { Usuario } from './usuario';

export class Visitante extends Usuario {
  limiteDeLivros(): number {
    return 1;
  }

  prazoEmDias(): number {
    return 3;
  }
}
