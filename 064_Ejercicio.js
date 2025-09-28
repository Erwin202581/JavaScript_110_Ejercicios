/*64.Unión e Intersección: */
//Encuentra unión e intersección de dos arrays.

// Definimos dos arrays
let array1 = [1, 2, 3, 4, 5];
let array2 = [4, 5, 6, 7, 8];

// --- Unión ---
let union = [...new Set([...array1, ...array2])];

// --- Intersección ---
let interseccion = array1.filter(elemento => array2.includes(elemento));

console.log("Array 1:", array1);
console.log("Array 2:", array2);
console.log("Unión:", union);
console.log("Intersección:", interseccion);
