import { ErrorComandoInvalido } from "./errores.js";
export function crearGestorDeTareas(){
    let tareas = [];

    return {
        agregarTareas: function(nombreRecibido, urgenciaRecibida){
            let tareaDuplicada = tareas.some(item => item.nombre === nombreRecibido);

            if (tareaDuplicada !== true) {
                let nuevaTarea = {  
                    nombre: nombreRecibido,
                    urgencia: urgenciaRecibida
                }
                tareas.push(nuevaTarea);
                return nuevaTarea;
            }   else {
                throw new ErrorComandoInvalido(`La tarea "${nombreRecibido}" ya existe en el inventario`);
            }
        },
        listarTareas: function(){
            return tareas;
        },
        eliminarTareas: function(datoRecibido){
            let posicion = tareas.findIndex(item => item.nombre === datoRecibido);
                    if (posicion === -1) {
                    throw new ErrorComandoInvalido(`La tarea "${datoRecibido}" no existe, es invalida o esta mal escrita`);
                    }   else    {
                        tareas.splice(posicion, 1)
                    }
        },
        estadisticasTareas: function(){
            let conteoUrgencia = tareas.reduce((inventario, tareaActual) => {
                    inventario[tareaActual.urgencia] = inventario[tareaActual.urgencia] ? inventario[tareaActual.urgencia] + 1 : 1;

                    return inventario;
                }, {});
            return conteoUrgencia;
        }
    }
};