/* 74. Filtrar Array:*/
//Array: Filtra elementos según diferentes criterios.

// Definimos un array con números
let numeros = [5, 12, 8, 130, 44];

// Creamos un nuevo array solo con los números mayores que 10
let mayoresQueDiez = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > 10) {
        mayoresQueDiez.push(numeros[i]); // Guardamos los que cumplen la condición
    }
}

console.log("Array original:", numeros);
console.log("Números mayores que 10:", mayoresQueDiez);
