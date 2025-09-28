/* 51.Suma de Matrices: */
// Suma dos matrices de igual dimensión.

// Definimos dos matrices (2x3 en este ejemplo)
let matrizA = [
  [1, 2, 3],
  [4, 5, 6]
];

let matrizB = [
  [7, 8, 9],
  [1, 2, 3]
];

// Creamos una matriz vacía para guardar el resultado
let matrizResultado = [];

// Recorremos las filas
for (let i = 0; i < matrizA.length; i++) {
  // Creamos una fila vacía
  let fila = [];
  
  // Recorremos las columnas
  for (let j = 0; j < matrizA[i].length; j++) {
    // Sumamos los elementos en la misma posición
    fila.push(matrizA[i][j] + matrizB[i][j]);
  }
  
  // Guardamos la fila en el resultado
  matrizResultado.push(fila);
}

// Mostramos el resultado
console.log("Matriz A:", matrizA);
console.log("Matriz B:", matrizB);
console.log("Resultado (A + B):", matrizResultado);
