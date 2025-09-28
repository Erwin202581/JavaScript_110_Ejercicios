/* 36. Clasificador de Triángulos: */
//Clasifica triángulos por sus lados (equilátero, isósceles, escaleno).

// Lados del triángulo (puedes cambiar los valores)
let lado1 = 5;
let lado2 = 5;
let lado3 = 8;

let tipoTriangulo;

// Usamos switch(true) para evaluar condiciones
switch (true) {
  case (lado1 === lado2 && lado2 === lado3):
    tipoTriangulo = "Equilátero";
    break;

  case (lado1 === lado2 || lado1 === lado3 || lado2 === lado3):
    tipoTriangulo = "Isósceles";
    break;

  case (lado1 !== lado2 && lado1 !== lado3 && lado2 !== lado3):
    tipoTriangulo = "Escaleno";
    break;

  default:
    tipoTriangulo = "No es un triángulo válido";
}

console.log("Lados del triángulo: " + lado1 + ", " + lado2 + ", " + lado3);
console.log("Tipo de triángulo: " + tipoTriangulo);
