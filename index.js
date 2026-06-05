import { ErrorComandoInvalido } from "./errores.js";

import { crearGestorDeTareas } from "./gestor.js";
const {agregarTareas, listarTareas, eliminarTareas, estadisticasTareas} = crearGestorDeTareas();

import readline from 'readline/promises'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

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
                let nivelUrgencia = await rl.question(`Cual es el nivel de urgencia en numero: `);
                agregarTareas(nombreTarea, nivelUrgencia);
                console.log(`Tarea agregada con exito`);
                    
            }   else if (respuesta === `estadisticas`){
                let reporte = estadisticasTareas();

                console.log(`Estadisticas de Urgencia------`);
                console.log(reporte);

            }   else if (respuesta === `eliminar`) {
                let inventario = listarTareas();
                if (inventario.length === 0){
                    console.log(`No hay nada que eliminar`);
                }   else    {
                    inventario.forEach((tareaActual, indice) => {
                        console.log(`${indice + 1}. ${tareaActual.nombre}`);
                    });
                    let dato = await rl.question(`Cual es el nombre de la tarea que deseas eliminar: `);
                    eliminarTareas(dato);
                    console.log(`Dato eliminado con exito`);
                } 
                
            }   else if (respuesta === `listar`) {

                let inventario = listarTareas();
                if (inventario.length === 0){
                    console.log(`No existe ninguna tarea aún`);
                }   else    {
                    inventario.forEach((tareaActual, indice) => {
                        console.log(`${indice + 1}. ${tareaActual.nombre} y su urgencia es ${tareaActual.urgencia} - Etiqueta: ${tareaActual.etiquetas?.[0] ?? "Sin etiqueta"}`);
                    });
                 }

            }   else {
                throw new ErrorComandoInvalido(`Comando no reconocido, intenta con otro`);
            }
        }   catch (error)   {
            if (error instanceof ErrorComandoInvalido){
                console.log(`El comando ingresado es INVALIDO: ${error.message}`)
            }   else    {
                console.log(`El error es perteneciente a otra cosa que no es una instancia`);
            }
        }
    };
}

principal();