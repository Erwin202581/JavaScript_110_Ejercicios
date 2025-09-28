/*56.Promedio de Array: */
//Calcula el promedio de los elementos de un array.

// Definimos un array de números
let numeros = [10, 20, 30, 40, 50];

// Variable para guardar la suma
let suma = 0;

// Recorremos el array y sumamos sus elementos
for (let i = 0; i < numeros.length; i++) {
  suma = suma + numeros[i];
}

// Calculamos el promedio
let promedio = suma / numeros.length;

// Mostramos el resultado
console.log("El promedio es:", promedio);
