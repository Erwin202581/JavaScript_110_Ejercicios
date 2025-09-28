/* 77. Matriz Identidad:*/
// Genera una matriz identidad de tamaño n.

// Definimos el tamaño de la matriz identidad
let n = 4;

// Creamos la matriz vacía
let identidad = [];

// Recorremos filas
for (let i = 0; i < n; i++) {
    identidad[i] = []; // Creamos una fila vacía
    
    // Recorremos columnas
    for (let j = 0; j < n; j++) {
        if (i === j) {
            identidad[i][j] = 1; // En la diagonal va un 1
        } else {
            identidad[i][j] = 0; // En el resto va un 0
        }
    }
}

console.log("Matriz identidad de tamaño", n, ":");
console.log(identidad);
