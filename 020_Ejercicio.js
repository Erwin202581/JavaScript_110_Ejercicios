/*20. Calculadora de Interés Simple:  */

//Calcula interés, capital, tiempo o tasa.

// Datos fijos
let capital = 1000;  // Capital en dinero
let tasa = 5;        // Tasa de interés en %
let tiempo = 2;      // Tiempo en años

// Fórmula del interés simple
let interes = (capital * tasa * tiempo) / 100;

// Monto total
let monto = capital + interes;

console.log("Capital: " + capital);
console.log("Tasa: " + tasa + "%");
console.log("Tiempo: " + tiempo + " años");
console.log("Interés ganado: " + interes);
console.log("Monto total: " + monto);

