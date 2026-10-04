import { Aluno } from "./aluno"
import { Professor } from "./professor"
import { Disciplina } from "./disciplina"
import { Turma } from "./turma"

const disciplina1: Disciplina = new Disciplina('POO')
const professor1: Professor = new Professor('001', 30, 'Pedro', '(00) 0 0000-0001', 'Engenharia', 'Engenheiro')
const turma1: Turma = new Turma(1, professor1, disciplina1)

const aluno1: Aluno = new Aluno('002', 10, 'Joao', '(00) 0 0000-0002', 1)
const aluno2: Aluno = new Aluno('003', 20, 'Jose', '(00) 0 0000-0003', 2)
const aluno3: Aluno = new Aluno('004', 50, 'Jair', '(00) 0 0000-0004', 3)

turma1.matricular(aluno1)
turma1.matricular(aluno2)
turma1.matricular(aluno3)

turma1.relatorio()
