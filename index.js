const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function principal(params) { 
    while (true) {
        try {
            let respuesta = await rl.question(`Que pasa crack: `);
            if (respuesta === `salir`)  {
                console.log(`Saliendo del Sistema...`);
                rl.close();
                break;
            }   else {
            throw new Error(`Comando no reconocido`);
            }
        }   catch (error)   {
            console.log(error.message === `Comando no reconocido` ? `Comando invalido, intenta de nuevo` : `Error interno fatal`);
        }
    };
}

principal();