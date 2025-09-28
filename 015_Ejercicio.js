/*15 Factorial:*/
// Calcula el factorial de un número.

let numero = 5; // cámbialo por el número que quieras
let factorial = 1;

for (let i = 1; i <= numero; i++) {
  factorial *= i; // factorial = factorial * i
}

console.log("El factorial de " + numero + " es: " + factorial);
