/*58. Fibonacci con Array: */
//Genera serie Fibonacci almacenando en array.

// Cantidad de términos que queremos
let n = 10;

// Creamos el array de Fibonacci
let fibonacci = [0, 1];

// Generamos la serie
for (let i = 2; i < n; i++) {
  fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}

// Mostramos el resultado
console.log("Serie Fibonacci:", fibonacci);
