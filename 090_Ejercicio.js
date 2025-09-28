/* 90. Calculadora Estadística:*/
//Funciones para media, mediana, moda.

// Función para calcular la media (promedio)
function media(arr) {
    let suma = 0;
    for (let i = 0; i < arr.length; i++) {
        suma += arr[i];
    }
    return suma / arr.length;
}

// Función para calcular la mediana
function mediana(arr) {
    let ordenado = [...arr].sort((a, b) => a - b); // copia ordenada
    let mitad = Math.floor(ordenado.length / 2);

    if (ordenado.length % 2 === 0) {
        // Si tiene cantidad par de elementos
        return (ordenado[mitad - 1] + ordenado[mitad]) / 2;
    } else {
        // Si tiene cantidad impar
        return ordenado[mitad];
    }
}

// Función para calcular la moda
function moda(arr) {
    let frecuencias = {};
    let maxFrecuencia = 0;
    let modas = [];

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        frecuencias[num] = (frecuencias[num] || 0) + 1;

        if (frecuencias[num] > maxFrecuencia) {
            maxFrecuencia = frecuencias[num];
        }
    }

    for (let num in frecuencias) {
        if (frecuencias[num] === maxFrecuencia) {
            modas.push(Number(num));
        }
    }

    return modas;
}

// Ejemplo de uso
let datos = [1, 2, 2, 3, 4, 5, 5, 5, 6];

console.log("Datos:", datos);
console.log("Media:", media(datos));
console.log("Mediana:", mediana(datos));
console.log("Moda:", moda(datos));
