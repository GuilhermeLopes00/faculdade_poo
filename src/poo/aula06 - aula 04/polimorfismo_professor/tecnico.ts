import { Usuario } from "./usuario"

export class Tecnico extends Usuario{
    limiteDeLivros(): number {
        return 20;
    }

    prazoEmDias(): number {
        return 30;
    }
}