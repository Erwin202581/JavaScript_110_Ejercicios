/*80. Camino en Matriz: */
// Encuentra caminos posibles en una matriz.

// Matriz de ejemplo (1 = libre, 0 = bloqueado)
let matriz = [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 1]
];

let n = matriz.length;

// Función para verificar si hay un camino
function hayCamino(matriz, i, j, camino) {
    // Caso base: si llegamos a la meta
    if (i === n - 1 && j === n - 1 && matriz[i][j] === 1) {
        camino.push([i, j]);
        return true;
    }

    // Verificar límites y si es un camino válido
    if (i < n && j < n && matriz[i][j] === 1) {
        // Guardar este paso
        camino.push([i, j]);

        // Moverse hacia abajo
        if (hayCamino(matriz, i + 1, j, camino)) {
            return true;
        }

        // Moverse hacia la derecha
        if (hayCamino(matriz, i, j + 1, camino)) {
            return true;
        }

        // Retroceder (backtracking)
        camino.pop();
    }

    return false;
}

// Guardar el camino encontrado
let camino = [];
if (hayCamino(matriz, 0, 0, camino)) {
    console.log("Camino encontrado:");
    console.log(camino);
} else {
    console.log("No existe un camino.");
}

