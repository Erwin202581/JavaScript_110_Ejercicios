/* 102. Par o Impar Ternario:*/
// Determina par/impar con ternario.

// Número fijo
let numero = 17;

// Operador ternario: si el número módulo 2 es 0 → par, sino → impar
let resultado = (numero % 2 === 0) ? "Par" : "Impar";

console.log("El número", numero, "es", resultado);
