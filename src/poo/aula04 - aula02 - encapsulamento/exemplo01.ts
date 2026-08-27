// exemplo de como funciona private

class Pessoa {
    nome: string = ''
    idade: number = 0
    private cpf: string = ''

    setCpf(cpf: string): void {
        this.cpf = cpf.replaceAll('.', '')
                      .replaceAll('-', '')
                      .trim()
    }

    getCpf(): string {
        return this.cpf
    }
}

let p: Pessoa = new Pessoa()
p.idade = 50
p.nome = 'Pedro'
// p.cpf = '000.000.000-00' - erro
p.setCpf(' 000.000.000-00')

console.log(p)

