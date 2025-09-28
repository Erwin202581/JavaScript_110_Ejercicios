/* 55. Máximo y Mínimo: */
// Encuentra el valor máximo y mínimo en un array.

// Definimos un array de números
let numeros = [10, 25, 3, 8, 50, 7];

// Suponemos que el primer número es el máximo y el mínimo
let maximo = numeros[0];
let minimo = numeros[0];

// Recorremos el array
for (let i = 1; i < numeros.length; i++) {
  if (numeros[i] > maximo) {
    maximo = numeros[i]; // actualiza el máximo
  }
  if (numeros[i] < minimo) {
    minimo = numeros[i]; // actualiza el mínimo
  }
}

// Mostramos resultados
console.log("El número máximo es:", maximo);
console.log("El número mínimo es:", minimo);
