/* 69. Combinar Arrays:*/
// Combina dos arrays ordenados en uno solo ordenado.

// Definimos dos arrays ya ordenados
let arr1 = [1, 3, 5, 7];
let arr2 = [2, 4, 6, 8];

// Combinamos los arrays
let combinado = arr1.concat(arr2);

// Ordenamos el array combinado
combinado.sort(function(a, b) {
    return a - b; // Orden numérico ascendente
});

console.log("Array combinado y ordenado:", combinado);
