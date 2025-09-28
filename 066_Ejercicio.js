/* 66. Matriz Transpuesta:*/
//Calcula la transpuesta de una matriz.

// Definimos una matriz de ejemplo (2x3)
let matriz = [
  [1, 2, 3],
  [4, 5, 6]
];

// Creamos una matriz vacía para la transpuesta
let transpuesta = [];

// Recorremos las columnas de la matriz original
for (let i = 0; i < matriz[0].length; i++) {
    transpuesta[i] = []; // Creamos una fila nueva en la transpuesta

    // Recorremos las filas de la matriz original
    for (let j = 0; j < matriz.length; j++) {
        transpuesta[i][j] = matriz[j][i]; // Intercambiamos filas por columnas
    }
}

console.log("Matriz original:");
console.log(matriz);

console.log("Matriz transpuesta:");
console.log(transpuesta);
