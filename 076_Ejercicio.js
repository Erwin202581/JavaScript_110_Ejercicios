/* 76.Reduce de Array:*/
//Reduce un array a un solo valor usando una función.

// Definimos un array de números
let numeros = [1, 2, 3, 4, 5];

// Variable para acumular la suma
let suma = 0;

// Recorremos el array y sumamos
for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
}

console.log("Array original:", numeros);
console.log("Suma total:", suma);
