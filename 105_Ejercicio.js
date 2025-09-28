/* 105. Clasificación Edad:*/
// Clasifica por rangos de edad usando ternario.

// Edad fija
let edad = 25;

// Operador ternario anidado
let categoria = (edad >= 0 && edad <= 12) ? "Niño" :
                (edad >= 13 && edad <= 17) ? "Adolescente" :
                (edad >= 18 && edad <= 64) ? "Adulto" :
                (edad >= 65) ? "Adulto Mayor" :
                "Edad inválida";

console.log("Edad:", edad, "Categoría:", categoria);
