/* 71.Subarray Máximo: */
// Encuentra el subarray con la suma máxima.

// Definimos un array con números (positivos y negativos)
let numeros = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

// Variable para guardar la suma máxima encontrada
let maxSuma = numeros[0];

// Recorremos todos los subarrays posibles
for (let i = 0; i < numeros.length; i++) {
    let sumaActual = 0;

    for (let j = i; j < numeros.length; j++) {
        sumaActual += numeros[j]; // sumamos los elementos del subarray
        if (sumaActual > maxSuma) {
            maxSuma = sumaActual; // guardamos si encontramos una suma mayor
        }
    }
}

console.log("El subarray con la suma máxima es:", maxSuma);
