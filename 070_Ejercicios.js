/* 70. Elementos Faltantes:*/
//Encuentra números faltantes en una secuencia.

// Definimos un array con números, pero falta alguno
let numeros = [1, 2, 4, 5, 7];

// Creamos un array para guardar los que faltan
let faltantes = [];

// Encontramos el máximo valor del array
let max = Math.max(...numeros);

// Recorremos desde 1 hasta el máximo número
for (let i = 1; i <= max; i++) {
    if (!numeros.includes(i)) {
        faltantes.push(i); // Si no está en el array, lo agregamos a faltantes
    }
}

console.log("Números originales:", numeros);
console.log("Números faltantes:", faltantes);
