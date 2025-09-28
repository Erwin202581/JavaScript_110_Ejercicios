/* 75. Map de Array:*/
//Transforma cada elemento de un array según una función.

// Definimos un array de números
let numeros = [1, 2, 3, 4, 5];

// Creamos un nuevo array vacío para guardar los resultados
let cuadrados = [];

// Recorremos el array y calculamos el cuadrado de cada número
for (let i = 0; i < numeros.length; i++) {
    cuadrados.push(numeros[i] * numeros[i]);
}

console.log("Array original:", numeros);
console.log("Array transformado (cuadrados):", cuadrados);
