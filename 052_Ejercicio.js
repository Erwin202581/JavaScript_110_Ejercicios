/* 52. Multiplicación de Matrices: */
// Multiplica dos matrices válidas.

// Definimos dos matrices
let matrizA = [
  [5, 2],
  [3, 4]
];

let matrizB = [
  [2, 0],
  [1, 2]
];

// Matriz resultado (inicialmente llena de ceros)
let filasA = matrizA.length;
let columnasA = matrizA[0].length;
let columnasB = matrizB[0].length;

let matrizResultado = [];

// Recorremos las filas de A
for (let i = 0; i < filasA; i++) {
  matrizResultado[i] = [];
  
  // Recorremos las columnas de B
  for (let j = 0; j < columnasB; j++) {
    let suma = 0;
    
    // Recorremos cada elemento de la fila de A y columna de B
    for (let k = 0; k < columnasA; k++) {
      suma += matrizA[i][k] * matrizB[k][j];
    }
    
    // Guardamos el resultado
    matrizResultado[i][j] = suma;
  }
}

// Mostramos resultado
console.log("Matriz A:", matrizA);
console.log("Matriz B:", matrizB);
console.log("Resultado (A x B):", matrizResultado);
