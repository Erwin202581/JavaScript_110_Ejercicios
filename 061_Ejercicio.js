/*61.Suma de Elementos:  */
//Calcula la suma de todos los elementos de un array.

// Definimos un array de números
let numeros = [5, 10, 15, 20, 25];

// Variable para guardar la suma
let suma = 0;

// Recorremos el array con un for
for (let i = 0; i < numeros.length; i++) {
  suma = suma + numeros[i];
}

// Mostramos el resultado
console.log("La suma de los elementos es:", suma);
