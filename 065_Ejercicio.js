/* 65.Array Invertido:*/
//Crea un nuevo array con los elementos en orden inverso.

// Definimos un array
let array = [1, 2, 3, 4, 5];

// Creamos un nuevo array vacío donde guardaremos el inverso
let arrayInvertido = [];

// Recorremos el array desde el último hasta el primero
for (let i = array.length - 1; i >= 0; i--) {
    arrayInvertido.push(array[i]); // Agregamos cada elemento al nuevo array
}

console.log("Array original:", array);
console.log("Array invertido:", arrayInvertido);
