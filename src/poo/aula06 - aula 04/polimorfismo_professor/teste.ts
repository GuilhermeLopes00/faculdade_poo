import { Aluno } from "./aluno"
import { Professor } from "./professor"
import { Usuario } from "./usuario"
import { Visitante } from "./visitante"
import { Tecnico } from "./tecnico"

function imprimirNomes(usuarios: Usuario[]){
    for (let u of usuarios){
        console.log(u.nome)
    }
}

let usuarios: Usuario[] = []
let u: Usuario
let p: Professor = new Professor("Joao")
let a: Aluno = new Aluno("pedro")
let v: Visitante = new Visitante("Jose")

usuarios.push(p)
usuarios.push(a)
usuarios.push(v)

u = p
u = a
u = v

imprimirNomes(usuarios)

let t: Tecnico = new Tecnico("Roberto")
usuarios.push(t)
u = t
imprimirNomes(usuarios)