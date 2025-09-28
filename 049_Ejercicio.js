/* 49.Inversor de Número:*/
// Invierte un número (123 → 321).

// Número fijo (puedes cambiarlo)
let numero = 123;

// Convertimos el número a cadena para poder recorrerlo
let numeroStr = numero.toString();

// Variable para guardar el número invertido
let invertido = "";

// Recorremos la cadena desde el final hasta el inicio
for (let i = numeroStr.length - 1; i >= 0; i--) {
  invertido += numeroStr[i];
}

// Convertimos el resultado de nuevo a número
let numeroInvertido = parseInt(invertido);

console.log("Número original: " + numero);
console.log("Número invertido: " + numeroInvertido);
