/* Conversor de Moneda: */
//Convierte entre diferentes monedas.

// --- Conversión de USD a COP ---
let dolares = 50;  // valor fijo en dólares
const tasaCambio = 4000; // 1 USD = 4000 COP

let pesosColombianos = dolares * tasaCambio;
console.log(dolares + " USD equivalen a " + pesosColombianos + " COP.");

// --- Conversión de COP a USD ---
let pesos = 200000; // valor fijo en pesos
let dolaresConvertidos = pesos / tasaCambio;
console.log(pesos + " COP equivalen a " + dolaresConvertidos + " USD.");
