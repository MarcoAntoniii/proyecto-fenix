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

let tareas = [];
async function principal(params) { 
    console.log(`Sistema de Tareas 

Los comandos son los siguientes:
*agregar - agrega una nueva tarea con su nivel de Urgencia
*estadisticas - observa el numero de urgencias por nivel
*listar - muestra las tareas
*eliminar - elimina alguna de las tareas
*salir - apagar el sistema
`)
    while (true) {
        try {
            let respuesta = await rl.question(`Ingrese su comando: `);
            if (respuesta === `salir`)  {
                console.log(`Saliendo del Sistema...`);
                rl.close();
                break;

            }   else if (respuesta === `agregar`){
                let nombreTarea = await rl.question(`Cual es el nombre de la tarea?: `);
                let tareaDuplicada = tareas.some(item => item.nombre === nombreTarea);
                if (tareaDuplicada === true){
                    throw new ErrorComandoInvalido(`La tarea "${nombreTarea}" ya existe en el inventario`);
                }   else    {
                    let nivelUrgencia = await rl.question(`Cual es el nivel de urgencia en numero?: `);
                    let nuevaTarea = {
                    nombre: nombreTarea,
                    urgencia: nivelUrgencia
                }
                tareas.push(nuevaTarea);
                console.log(`La tarea fue agregada con exito`);
                }
            }   else if (respuesta === `estadisticas`){
                let conteoUrgencia = tareas.reduce((inventario, tareaActual) => {
                    inventario[tareaActual.urgencia] = inventario[tareaActual.urgencia] ? inventario[tareaActual.urgencia] + 1 : 1;

                    return inventario;
                }, {});
                console.log(`Estadisticas de Urgencia------`);
                console.log(conteoUrgencia);

            }   else if (respuesta === `eliminar`) {
                if (tareas.length === 0){
                    console.log(`No hay nada que eliminar`);
                }   else    {
                    tareas.forEach((tareaActual, indice) => {
                        console.log(`${indice + 1}. ${tareaActual.nombre}`);
                    });
                    let dato = await rl.question(`Cual es el nombre de la tarea que deseas eliminar: `);
                    let posicion = tareas.findIndex(item => item.nombre === dato);
                    if (posicion === -1) {
                    console.log(`Dato incorrecto o tarea inexistente`);
                    }   else    {
                        tareas.splice(posicion, 1)
                        console.log(`Dato eliminado`);
                    }
                }
            }   else if (respuesta === `listar`) {
                if (tareas.length === 0){
                    console.log(`No existe ninguna tarea aún`);
                }   else    {
                    tareas.forEach((tareaActual, indice) => {
                        console.log(`${indice + 1}. ${tareaActual.nombre} y su urgencia es ${tareaActual.urgencia} - Etiqueta: ${tareaActual.etiquetas?.[0] ?? "Sin etiqueta"}`);
                    });
                 }
            }   else {
                throw new ErrorComandoInvalido(`Comando no reconocido, intenta con otro`);
            }
        }   catch (error)   {
            if (error instanceof ErrorComandoInvalido){
                console.log(`El comando ingresado es INVALIDO: ${error.message}`)
            }   else{
                console.log(`El error es perteneciente a otra cosa que no es una instancia`);
            }
        }
    };
}

principal();