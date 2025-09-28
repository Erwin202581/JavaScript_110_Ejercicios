/* 60. Criba de Eratóstenes: */
//Encuentra todos los primos hasta un número n.

// Definimos el límite
let n = 50;

// Creamos un array "esPrimo" y asumimos que todos los números son primos al inicio
let esPrimo = new Array(n + 1).fill(true);

// 0 y 1 no son primos
esPrimo[0] = false;
esPrimo[1] = false;

// Algoritmo de la Criba
for (let i = 2; i * i <= n; i++) {
  if (esPrimo[i]) {
    // Marcamos múltiplos de i como no primos
    for (let j = i * i; j <= n; j += i) {
      esPrimo[j] = false;
    }
  }
}

// Guardamos los números primos en un array
let primos = [];
for (let i = 2; i <= n; i++) {
  if (esPrimo[i]) {
    primos.push(i);
  }
}

// Mostramos el resultado
console.log("Números primos hasta", n, ":", primos);
