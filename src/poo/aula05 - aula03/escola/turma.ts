import { Aluno } from './aluno'
import { Professor } from './professor'
import { Disciplina } from './disciplina'

export class Turma {

    private alunos: Aluno[]

    constructor(
        private semestre: number, 
        private professor: Professor, 
        private disciplina: Disciplina
    ) 
    {
        this.semestre = semestre
        this.professor = professor
        this.disciplina = disciplina
        this.alunos = []
    }

    public matricular(aluno: Aluno): void {
        this.alunos.push(aluno)
    }

    public dadosTurma(): void{
        console.log(`Turma de ${this.disciplina.dadosDisciplina()}`)
        console.log(`Semestre ${this.semestre}`)
        console.log(`Professor: ${this.professor.dadosProfessor()}`)
    }

    public listarAlunos(): void{
        for(const aluno of this.alunos){
            console.log('- ' + aluno.dadosAluno())
        }
    }

    public relatorio(): void{
        this.dadosTurma()
        console.log('Alunos matrículados: ' + this.alunos.length)
        this.listarAlunos()
    }
}