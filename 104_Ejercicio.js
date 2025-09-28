/* Año Bisiesto Ternario:*/
// Versión compacta con ternario.

// Año fijo
let año = 2024;

// Operador ternario compacto
let resultado = (año % 4 === 0 && (año % 100 !== 0 || año % 400 === 0)) 
                ? "Bisiesto" 
                : "No Bisiesto";

console.log("El año", año, "es", resultado);


