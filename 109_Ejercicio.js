/* 109. Tipo de Triángulo:*/
// Clasificación compacta de triángulos.

// Lados fijos
let a = 5;
let b = 5;
let c = 8;

// Clasificación compacta con ternario anidado
let tipo = (a === b && b === c) ? "Equilátero" :
           (a === b || b === c || a === c) ? "Isósceles" :
           (a !== b && b !== c && a !== c) ? "Escaleno" :
           "Triángulo inválido";

console.log("Triángulo con lados", a, b, c, "es:", tipo);
