class ClasseBase {
    public x: number = 10
    protected y: number = 20
    private z: number = 30
}

class ClasseDerivada extends ClasseBase {
    public mostrarAtributos() {
        console.log(this.x)
        console.log(this.y)
        // console.log(this.z) erro
    }
}

let t = new ClasseDerivada()
t.mostrarAtributos()