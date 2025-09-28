/* 106. Nota a Letra:*/
// Conversión compacta de nota numérica a letra.

// Nota fija (0 a 100)
let nota = 85;

// Conversión compacta con ternario anidado
let letra = (nota >= 90 && nota <= 100) ? "A" :
            (nota >= 80 && nota < 90)  ? "B" :
            (nota >= 70 && nota < 80)  ? "C" :
            (nota >= 60 && nota < 70)  ? "D" :
            (nota >= 0 && nota < 60)   ? "F" :
            "Nota inválida";

console.log("La nota", nota, "corresponde a la letra:", letra);
