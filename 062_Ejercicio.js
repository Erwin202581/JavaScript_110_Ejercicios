/* 62. Elementos Únicos: */
//Encuentra elementos que no se repiten en un array.

// Definimos un array con números (algunos repetidos)
let numeros = [2, 3, 4, 2, 5, 6, 3, 7, 8, 5];

// Array para guardar los elementos únicos
let unicos = [];

// Recorremos el array
for (let i = 0; i < numeros.length; i++) {
  let contador = 0;

  // Contamos cuántas veces aparece el número
  for (let j = 0; j < numeros.length; j++) {
    if (numeros[i] === numeros[j]) {
      contador++;
    }
  }

  // Si aparece solo una vez, lo agregamos a la lista de únicos
  if (contador === 1) {
    unicos.push(numeros[i]);
  }
}

// Mostramos el resultado
console.log("Elementos únicos:", unicos);
