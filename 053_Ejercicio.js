/* 53.Búsqueda en Array: */
// Busca un elemento en un array.

// Definimos un array de ejemplo
let numeros = [10, 20, 30, 40, 50];

// Elemento a buscar
let buscar = 30;
let encontrado = false;

// Recorremos el array
for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] === buscar) {
    encontrado = true;
    console.log("Elemento encontrado en la posición:", i);
    break; // salimos del bucle cuando lo encontramos
  }
}

// Si no lo encuentra
if (!encontrado) {
  console.log("Elemento NO encontrado en el array.");
}
