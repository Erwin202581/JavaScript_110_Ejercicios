/* 68.Buscar y Reemplazar:*/
//Busca un valor en array y lo reemplaza por otro.

// Definimos un array de ejemplo
let numeros = [10, 20, 30, 40, 50];

// Valor que queremos buscar
let buscar = 30;

// Valor por el que vamos a reemplazar
let reemplazar = 99;

// Recorremos el array con un for
for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] === buscar) {
        numeros[i] = reemplazar; // Reemplazamos el valor encontrado
    }
}

console.log("Array después de reemplazar:", numeros);
