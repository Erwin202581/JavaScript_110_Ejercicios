/* 72.Pares que Suman:*/
//Encuentra pares de números que sumen un valor dado.

// Definimos un array de números
let numeros = [2, 4, 3, 7, 5, 8];

// Definimos el valor objetivo
let objetivo = 10;

// Recorremos el array buscando pares
for (let i = 0; i < numeros.length; i++) {
    for (let j = i + 1; j < numeros.length; j++) {
        if (numeros[i] + numeros[j] === objetivo) {
            console.log("Par encontrado:", numeros[i], "+", numeros[j], "=", objetivo);
        }
    }
}
