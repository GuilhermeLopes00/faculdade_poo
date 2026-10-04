import { Usuario } from './usuario';

export class Professor extends Usuario {
  limiteDeLivros(): number {
    return 10;
  }

  prazoEmDias(): number {
    return 30;
  }
}
