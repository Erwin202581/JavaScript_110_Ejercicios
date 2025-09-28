/* 95. Función de Búsqueda Binaria:*/
// Implementa búsqueda binaria en array ordenado.

// Función de búsqueda binaria
function busquedaBinaria(array, objetivo) {
    let inicio = 0;
    let fin = array.length - 1;

    while (inicio <= fin) {
        // Encontrar el punto medio
        let medio = Math.floor((inicio + fin) / 2);

        if (array[medio] === objetivo) {
            return medio; // Devuelve la posición donde lo encontró
        } 
        else if (array[medio] < objetivo) {
            inicio = medio + 1; // Buscar en la mitad derecha
        } 
        else {
            fin = medio - 1; // Buscar en la mitad izquierda
        }
    }

    return -1; // Si no lo encuentra
}

// Ejemplo de uso
let numeros = [2, 4, 6, 8, 10, 12, 14];
let buscar = 10;

let resultado = busquedaBinaria(numeros, buscar);

if (resultado !== -1) {
    console.log(`El número ${buscar} está en la posición ${resultado}.`);
} else {
    console.log(`El número ${buscar} no se encuentra en el array.`);
}
