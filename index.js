const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class ErrorComandoInvalido extends Error {
    constructor(mensaje){
        super(mensaje);
        this.name = "ComandoInvalido";
    }
}

async function principal(params) { 
    while (true) {
        try {
            let respuesta = await rl.question(`Que pasa crack: `);
            if (respuesta === `salir`)  {
                console.log(`Saliendo del Sistema...`);
                rl.close();
                break;
            }   else {
                throw new ErrorComandoInvalido(`Comando no reconocido, intenta con otro`);
            }
        }   catch (error)   {
            if (error instanceof ErrorComandoInvalido){
                console.log(`El comando ingresado es INVALIDO: ${error.message}`)
            }
        }
    };
}

principal();