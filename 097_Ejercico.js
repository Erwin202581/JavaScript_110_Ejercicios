
/* 97. Calculadora Científica:*/
// Funciones trigonométricas, logaritmos, etc.

// Funciones
function seno(grados) {
  let rad = grados * (Math.PI / 180);
  return Math.sin(rad);
}

function coseno(grados) {
  let rad = grados * (Math.PI / 180);
  return Math.cos(rad);
}

function tangente(grados) {
  let rad = grados * (Math.PI / 180);
  return Math.tan(rad);
}

function logNat(x) {
  return Math.log(x); // logaritmo natural (base e)
}

function logBase10(x) {
  return Math.log10(x); // logaritmo base 10
}

function potencia(base, exp) {
  return Math.pow(base, exp);
}

function raizCuadrada(x) {
  return Math.sqrt(x);
}

// 📌 Ejemplos con números fijos
console.log("Seno de 30° =", seno(30));
console.log("Coseno de 60° =", coseno(60));
console.log("Tangente de 45° =", tangente(45));
console.log("Logaritmo natural de 10 =", logNat(10));
console.log("Logaritmo base 10 de 1000 =", logBase10(1000));
console.log("2 elevado a 5 =", potencia(2, 5));
console.log("Raíz cuadrada de 81 =", raizCuadrada(81));



















































