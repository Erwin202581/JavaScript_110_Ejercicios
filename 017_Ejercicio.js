/* 17. MCD y MCM: */
// Calcula el máximo común divisor y mínimo común múltiplo.

// Función para calcular el MCD con el algoritmo de Euclides
function mcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

// Función para calcular el MCM usando el MCD
function mcm(a, b) {
  return (a * b) / mcd(a, b);
}

// Ejemplo
let num1 = 12;
let num2 = 18;

console.log("MCD de " + num1 + " y " + num2 + " es: " + mcd(num1, num2));
console.log("MCM de " + num1 + " y " + num2 + " es: " + mcm(num1, num2));
