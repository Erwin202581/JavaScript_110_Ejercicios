/* 78.Simetría de Matriz:*/
//Verifica si una matriz es simétrica.

// Definimos una matriz de ejemplo
let matriz = [
    [1, 2, 3],
    [2, 5, 6],
    [3, 6, 9]
];

// Función para verificar simetría
function esSimetrica(matriz) {
    let n = matriz.length; // número de filas

    // Recorremos la matriz
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            // Comparamos elemento con su opuesto en la transpuesta
            if (matriz[i][j] !== matriz[j][i]) {
                return false; // Si encontramos diferencia, no es simétrica
            }
        }
    }
    return true; // Si pasa todo, es simétrica
}

// Probar la función
if (esSimetrica(matriz)) {
    console.log(" La matriz es simétrica");
} else {
    console.log(" La matriz NO es simétrica");
}
