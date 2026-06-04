export class ErrorComandoInvalido extends Error {
    constructor(mensaje){
        super(mensaje);
        this.name = "ComandoInvalido";
    }
}