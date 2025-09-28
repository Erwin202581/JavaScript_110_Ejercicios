/*45.Números Primos: */
// Genera los primeros n números primos.

// Cantidad de números primos que queremos mostrar
let n = 10;

console.log("Los primeros " + n + " números primos son:");

// Contador de primos encontrados
let contador = 0;

// Número que vamos a ir probando si es primo
let numero = 2; 

while (contador < n) {
  let esPrimo = true;

  // Verificar si 'numero' es primo
  for (let i = 2; i < numero; i++) {
    if (numero % i === 0) {
      esPrimo = false;
      break;
    }
  }

  // Si es primo, lo mostramos
  if (esPrimo) {
    console.log(numero);
    contador++;
  }

  numero++;
}

