/* 63.Rotación de Array:*/
//Rota los elementos de un array k posiciones.

// Definimos el array
let numeros = [1, 2, 3, 4, 5];

// Número de posiciones a rotar
let k = 2;

// Hacemos la rotación k veces
for (let i = 0; i < k; i++) {
  // Quitamos el último elemento
  let ultimo = numeros.pop();
  // Lo ponemos al inicio
  numeros.unshift(ultimo);
}

console.log("Array rotado:", numeros);
