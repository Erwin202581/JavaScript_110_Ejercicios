/* 67. Diagonal Principal:*/
//Suma los elementos de la diagonal principal de una matriz.

// Definimos una matriz cuadrada (3x3 en este ejemplo)
let matriz = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// Variable para acumular la suma
let sumaDiagonal = 0;

// Recorremos la matriz
for (let i = 0; i < matriz.length; i++) {
    sumaDiagonal += matriz[i][i]; // Tomamos los elementos donde fila = columna
}

console.log("Matriz:");
console.log(matriz);

console.log("La suma de la diagonal principal es:", sumaDiagonal);

