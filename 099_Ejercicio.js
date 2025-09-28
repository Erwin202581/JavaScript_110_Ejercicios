/* 99.Simulador de Dados:*/ 
// Función que simula lanzamiento de dados.

// Función que simula lanzar un dado (de 6 caras)
function lanzarDado() {
  // Math.random() genera un número entre 0 y 1
  // Multiplicamos por 6 y sumamos 1 → número entre 1 y 6
  return Math.floor(Math.random() * 6) + 1;
}

// Simulación: lanzamos dos dados
let dado1 = lanzarDado();
let dado2 = lanzarDado();

console.log("Dado 1:", dado1);
console.log("Dado 2:", dado2);
console.log("Suma de los dos dados:", dado1 + dado2);
