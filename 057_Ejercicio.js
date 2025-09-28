/* 57. Frecuencia de Elementos: */
//Cuenta cuántas veces aparece cada elemento enun array.

// Definimos un array con algunos números
let numeros = [2, 3, 2, 5, 3, 2, 4, 5, 3];

// Objeto para guardar las frecuencias
let frecuencia = {};

// Recorremos el array
for (let i = 0; i < numeros.length; i++) {
  let elemento = numeros[i];

  if (frecuencia[elemento]) {
    frecuencia[elemento]++; // si ya existe, sumamos 1
  } else {
    frecuencia[elemento] = 1; // si no existe, lo iniciamos en 1
  }
}

// Mostramos las frecuencias
console.log("Frecuencia de elementos:", frecuencia);

