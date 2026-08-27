export class Usuario{
    private _email: string = ''

    set email(valor: string) {
        if(!valor.includes('@')){
            return
        }
        this._email = valor
    }
    
    get email(): string {
        return this._email
    }
}

let u: Usuario = new Usuario()

u.email = 'Teste'
let test: string = u.email + '02'

console.log(u.email)
console.log(test)