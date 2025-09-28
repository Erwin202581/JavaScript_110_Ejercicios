/* 79.Rotar Matriz 90°:*/
//Rota una matriz 90 grados en sentido horario.

// Matriz de ejemplo
let matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Función para rotar la matriz 90° en sentido horario
function rotarMatriz90(matriz) {
    let n = matriz.length;
    let resultado = [];

    // Crear una nueva matriz vacía con las mismas dimensiones
    for (let i = 0; i < n; i++) {
        resultado.push([]);
    }

    // Llenar la nueva matriz rotada
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            resultado[j][n - 1 - i] = matriz[i][j];
        }
    }

    return resultado;
}

// Probar la función
let rotada = rotarMatriz90(matriz);

console.log("Matriz original:");
console.log(matriz);

console.log("Matriz rotada 90°:");
console.log(rotada);
